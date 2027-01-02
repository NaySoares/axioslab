#!/usr/bin/env node
/**
 * BIBLIOTECA — gera o mini-site public/blog/biblioteca/index.html
 * (HTML+CSS+JS autocontido, no estilo do protótipo aprovado: IBM Plex,
 * claro/escuro do sistema, acento vermelho #B22235) a partir de duas
 * fontes:
 *
 * 1. EPUBs em public/books/files/<lista>/<slug>.epub
 *    Título, autor, capa embutida, formato e tamanho são extraídos do
 *    próprio arquivo (metadados OPF). A pasta <lista> é a lista do livro.
 *
 * 2. Arquivos de correção em content/books/<lista>/<slug>.json
 *    Campos opcionais: title, author, cover, file, link, format, size,
 *    lists. A correção vence o EPUB campo a campo; o que faltar vem do
 *    EPUB. Sem EPUB, o JSON sozinho representa o livro na biblioteca.
 *    `link` é uma URL externa de download (o botão aponta para ela em
 *    vez de um arquivo local). Sem `file` e sem `link`, o livro aparece
 *    sem botão de download.
 *
 * Ordem, títulos e descrições das listas: content/books/listas.json
 * ([{ "id": "america", "title": "América", "description": "..." }, ...]).
 * A description é opcional: frase exibida abaixo do título da lista;
 * sem ela, nenhum parágrafo é renderizado. Lista encontrada sem
 * cadastro entra no fim, com o título derivado do id.
 *
 * Sem dependências: o EPUB é um ZIP, lido aqui pelo diretório central e
 * inflado com o zlib do Node. Uso: `node scripts/build-books.mjs`
 * (aceita `--root <pasta>` para rodar sobre outra árvore, ex.: testes).
 * Guia completo em docs/BIBLIOTECA.md.
 */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const rootArgIndex = process.argv.indexOf("--root");
const root =
  rootArgIndex !== -1 && process.argv[rootArgIndex + 1]
    ? path.resolve(process.argv[rootArgIndex + 1])
    : path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const contentDir = path.join(root, "content", "books");
const filesDir = path.join(root, "public", "books", "files");
const generatedCoversDir = path.join(
  root,
  "public",
  "books",
  "covers",
  "generated",
);
const outputFile = path.join(root, "public", "blog", "biblioteca", "index.html");

/* ------------------------------------------------------------------ ZIP */

function readZipEntries(buffer) {
  // End of central directory: assinatura 0x06054b50, procurada do fim.
  let eocd = -1;
  const minPos = Math.max(0, buffer.length - 22 - 0xffff);
  for (let i = buffer.length - 22; i >= minPos; i--) {
    if (buffer.readUInt32LE(i) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd === -1) throw new Error("ZIP sem diretório central (EOCD).");

  const total = buffer.readUInt16LE(eocd + 10);
  let offset = buffer.readUInt32LE(eocd + 16);
  const entries = new Map();

  for (let n = 0; n < total; n++) {
    if (buffer.readUInt32LE(offset) !== 0x02014b50) {
      throw new Error("Diretório central do ZIP corrompido.");
    }
    const method = buffer.readUInt16LE(offset + 10);
    const compressedSize = buffer.readUInt32LE(offset + 20);
    const nameLength = buffer.readUInt16LE(offset + 28);
    const extraLength = buffer.readUInt16LE(offset + 30);
    const commentLength = buffer.readUInt16LE(offset + 32);
    const localOffset = buffer.readUInt32LE(offset + 42);
    const name = buffer.toString(
      "utf8",
      offset + 46,
      offset + 46 + nameLength,
    );
    entries.set(name, { method, compressedSize, localOffset });
    offset += 46 + nameLength + extraLength + commentLength;
  }

  return {
    names: [...entries.keys()],
    read(name) {
      const entry = entries.get(name);
      if (!entry) return null;
      const local = entry.localOffset;
      if (buffer.readUInt32LE(local) !== 0x04034b50) {
        throw new Error(`Cabeçalho local inválido para ${name}.`);
      }
      const nameLength = buffer.readUInt16LE(local + 26);
      const extraLength = buffer.readUInt16LE(local + 28);
      const start = local + 30 + nameLength + extraLength;
      const data = buffer.subarray(start, start + entry.compressedSize);
      if (entry.method === 0) return Buffer.from(data); // store
      if (entry.method === 8) return zlib.inflateRawSync(data); // deflate
      throw new Error(
        `Método de compressão ${entry.method} não suportado (${name}).`,
      );
    },
  };
}

/* ------------------------------------------------------------------ XML */

function decodeXml(text) {
  return text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) =>
      String.fromCodePoint(parseInt(hex, 16)),
    )
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .trim();
}

function tagText(xml, tag) {
  const match = xml.match(
    new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, "i"),
  );
  if (!match) return undefined;
  // CDATA sai antes da remoção de tags, senão o conteúdo some junto.
  const withoutCdata = match[1].replace(
    /<!\[CDATA\[([\s\S]*?)\]\]>/g,
    (_, inner) => inner.replace(/&/g, "&amp;").replace(/</g, "&lt;"),
  );
  const text = decodeXml(withoutCdata.replace(/<[^>]+>/g, " "));
  return text.replace(/\s+/g, " ").trim() || undefined;
}

function parseAttrs(tag) {
  const attrs = {};
  for (const match of tag.matchAll(/([\w:-]+)\s*=\s*"([^"]*)"|([\w:-]+)\s*=\s*'([^']*)'/g)) {
    attrs[match[1] ?? match[3]] = decodeXml(match[2] ?? match[4]);
  }
  return attrs;
}

/* ----------------------------------------------------------------- EPUB */

const coverExtensions = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/gif": "gif",
  "image/webp": "webp",
  "image/svg+xml": "svg",
};

/**
 * Extrai título, autor e capa (bytes) de um EPUB.
 * Retorna { title?, author?, cover?: { data, extension } }.
 */
function readEpub(filePath) {
  const zip = readZipEntries(fs.readFileSync(filePath));

  const container = zip.read("META-INF/container.xml")?.toString("utf8");
  const opfPath =
    container?.match(/full-path\s*=\s*"([^"]+)"/)?.[1] ??
    container?.match(/full-path\s*=\s*'([^']+)'/)?.[1] ??
    zip.names.find((name) => name.toLowerCase().endsWith(".opf"));
  if (!opfPath) throw new Error("EPUB sem arquivo OPF.");
  const opf = zip.read(opfPath)?.toString("utf8");
  if (!opf) throw new Error(`OPF não encontrado no EPUB: ${opfPath}`);
  const opfDir = path.posix.dirname(opfPath);

  const items = [...opf.matchAll(/<item\b[^>]*>/gi)].map((match) =>
    parseAttrs(match[0]),
  );
  const metas = [...opf.matchAll(/<meta\b[^>]*>/gi)].map((match) =>
    parseAttrs(match[0]),
  );

  // Capa: <meta name="cover" content="id-ou-arquivo"> ou
  // <item properties="cover-image"> (EPUB 3).
  const coverMeta = metas.find(
    (meta) => meta.name?.toLowerCase() === "cover",
  )?.content;
  const coverItem =
    items.find((item) => item.id === coverMeta) ??
    items.find((item) => item.href === coverMeta) ??
    items.find((item) =>
      (item.properties ?? "").split(/\s+/).includes("cover-image"),
    );

  let cover;
  if (coverItem?.href) {
    const href = decodeURIComponent(coverItem.href);
    const coverPath =
      opfDir === "." ? href : path.posix.normalize(`${opfDir}/${href}`);
    const data = zip.read(coverPath);
    if (data) {
      const extension =
        coverExtensions[coverItem["media-type"]] ??
        path.posix.extname(href).slice(1).toLowerCase() ??
        "jpg";
      cover = { data, extension: extension || "jpg" };
    }
  }

  return {
    title: tagText(opf, "dc:title"),
    author: tagText(opf, "dc:creator"),
    cover,
  };
}

/* -------------------------------------------------------------- utilidades */

function slugify(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function titleFromId(id) {
  return id
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB"];
  let value = bytes / 1024;
  let unit = units[0];
  for (let i = 1; i < units.length && value >= 1024; i++) {
    value /= 1024;
    unit = units[i];
  }
  const formatted = value
    .toFixed(value >= 100 ? 0 : 1)
    .replace(".", ",")
    .replace(/,0$/, "");
  return `${formatted} ${unit}`;
}

function listSubdirs(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

/* ------------------------------------------------------------------ main */

// Capas geradas são regeneradas a cada build (e ficam fora do git).
fs.rmSync(generatedCoversDir, { recursive: true, force: true });

// Listas cadastradas, na ordem de exibição.
const registeredLists = [];
const listsFile = path.join(contentDir, "listas.json");
if (fs.existsSync(listsFile)) {
  for (const entry of readJson(listsFile)) {
    if (entry?.id) {
      registeredLists.push({
        id: String(entry.id),
        title: String(entry.title ?? titleFromId(String(entry.id))),
        description: entry.description ? String(entry.description) : "",
      });
    }
  }
}
const knownLists = new Map(registeredLists.map((list) => [list.id, list]));

function ensureList(id, title) {
  if (!knownLists.has(id)) {
    const list = { id, title: title ?? titleFromId(id) };
    knownLists.set(id, list);
    registeredLists.push(list);
  }
  return knownLists.get(id);
}

/** Resolve um nome de lista da correção ("América", "america", "Essenciais"). */
function resolveList(name) {
  const wanted = String(name).trim();
  const byId = knownLists.get(wanted) ?? knownLists.get(slugify(wanted));
  if (byId) return byId;
  const byTitle = registeredLists.find(
    (list) => list.title.toLocaleLowerCase("pt-BR") === wanted.toLocaleLowerCase("pt-BR"),
  );
  if (byTitle) return byTitle;
  return ensureList(slugify(wanted), wanted);
}

// EPUBs nas pastas de lista: public/books/files/<lista>/<slug>.epub
const epubs = new Map(); // chave "<lista>/<slug>" -> registro
for (const listId of listSubdirs(filesDir)) {
  const dir = path.join(filesDir, listId);
  for (const file of fs.readdirSync(dir).sort()) {
    if (!file.toLowerCase().endsWith(".epub")) continue;
    const slug = file.slice(0, -".epub".length);
    epubs.set(`${listId}/${slug}`, {
      slug,
      listId,
      filePath: path.join(dir, file),
      publicPath: `/books/files/${listId}/${file}`,
      consumed: false,
    });
  }
}

// Correções: content/books/<lista>/<slug>.json
const corrections = [];
for (const listId of listSubdirs(contentDir)) {
  const dir = path.join(contentDir, listId);
  for (const file of fs.readdirSync(dir).sort()) {
    if (!file.toLowerCase().endsWith(".json")) continue;
    const slug = file.slice(0, -".json".length);
    corrections.push({
      slug,
      listId,
      data: readJson(path.join(dir, file)),
    });
  }
}

const books = [];

function buildBook({ slug, defaultListId, correction, epub }) {
  const data = correction ?? {};
  let epubMeta = {};
  if (epub) {
    try {
      epubMeta = readEpub(epub.filePath);
    } catch (error) {
      console.warn(
        `[biblioteca] Não consegui ler ${path.relative(root, epub.filePath)}: ${error.message}`,
      );
    }
  }

  const title = data.title ?? epubMeta.title ?? titleFromId(slug);
  const author = data.author ?? epubMeta.author ?? "";

  // Capa: a da correção vence; senão, a embutida no EPUB é extraída;
  // sem nenhuma, a página desenha a capa tipográfica.
  let cover = data.cover;
  if (!cover && epubMeta.cover) {
    fs.mkdirSync(generatedCoversDir, { recursive: true });
    const fileName = `${slug}.${epubMeta.cover.extension}`;
    fs.writeFileSync(path.join(generatedCoversDir, fileName), epubMeta.cover.data);
    cover = `/books/covers/generated/${fileName}`;
  }

  // Download: `link` externo vence o arquivo local; sem nenhum dos dois,
  // o livro fica sem botão.
  let download;
  const localFile = data.file ?? epub?.publicPath;
  if (data.link) {
    download = { href: data.link, external: true };
  } else if (localFile) {
    download = { href: localFile, external: false };
  }
  if (download) {
    const format =
      data.format ??
      (localFile && !data.link
        ? path.posix.extname(localFile).slice(1).toUpperCase() || undefined
        : undefined);
    let size = data.size;
    if (size === undefined && epub && !data.link) {
      size = formatSize(fs.statSync(epub.filePath).size);
    } else if (typeof size === "number") {
      size = formatSize(size);
    }
    if (format) download.format = String(format).toUpperCase();
    if (size) download.size = String(size);
  }

  const listIds = Array.isArray(data.lists) && data.lists.length > 0
    ? data.lists.map((name) => resolveList(name).id)
    : [ensureList(defaultListId).id];

  return {
    book: {
      id: slug,
      title: String(title),
      author: String(author),
      ...(cover ? { cover: String(cover) } : {}),
      ...(typeof data.observacao === "string" && data.observacao.trim()
        ? { observacao: data.observacao.trim() }
        : {}),
      ...(download ? { download } : {}),
    },
    listIds,
  };
}

// 1. Livros com correção (com ou sem EPUB correspondente).
for (const correction of corrections) {
  let epub = epubs.get(`${correction.listId}/${correction.slug}`);
  // A correção pode apontar `file` para um EPUB fora da convenção de
  // pastas (ex.: arquivo antigo na raiz de public/books/files/): os
  // metadados vêm dele mesmo assim.
  if (!epub && correction.data.file?.toLowerCase().endsWith(".epub")) {
    const filePath = path.join(root, "public", correction.data.file);
    if (fs.existsSync(filePath)) {
      epub = [...epubs.values()].find(
        (candidate) => candidate.publicPath === correction.data.file,
      ) ?? {
        slug: correction.slug,
        listId: correction.listId,
        filePath,
        publicPath: correction.data.file,
        consumed: false,
      };
    }
  }
  if (epub) epub.consumed = true;
  books.push(
    buildBook({
      slug: correction.slug,
      defaultListId: correction.listId,
      correction: correction.data,
      epub,
    }),
  );
}

// 2. EPUBs sem correção: entram só com os metadados do arquivo.
for (const epub of epubs.values()) {
  if (epub.consumed) continue;
  books.push(
    buildBook({ slug: epub.slug, defaultListId: epub.listId, epub }),
  );
}

// Agrupa por lista, na ordem cadastrada; listas vazias não aparecem.
const lists = registeredLists
  .map((list) => ({
    id: list.id,
    title: list.title,
    description: list.description ?? "",
    books: books
      .filter((entry) => entry.listIds.includes(list.id))
      .map((entry) => entry.book)
      .sort((a, b) => a.title.localeCompare(b.title, "pt-BR")),
  }))
  .filter((list) => list.books.length > 0);

const total = new Set(books.map((entry) => entry.book.id)).size;

/* ------------------------------------------------------- mini-site HTML */
/* Página autocontida no estilo do protótipo aprovado ("AxiosLab —
   Biblioteca"): IBM Plex Serif/Sans/Mono, claro/escuro seguindo o
   sistema, paleta do artigo Kindle, acento vermelho #B22235, barra de
   índice translúcida com blur, capas tipográficas de reserva, busca e
   pílulas com seção ativa em JS puro. Sem framework, sem navbar do
   site: é um item do blog como os outros mini-sites. */

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const palettes = [
  "p-verde", "p-vinho", "p-marinho", "p-ocre", "p-ardosia", "p-ameixa",
  "p-terra", "p-carvao", "p-petroleo", "p-oliva", "p-indigo", "p-carmim",
  "p-areia", "p-papel", "p-azulclaro",
];

function paletteFor(id) {
  let hash = 0;
  for (const char of id) hash = (hash * 31 + char.codePointAt(0)) >>> 0;
  return palettes[hash % palettes.length];
}

const dlIcon =
  '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0 4.5-4.5M12 15 7.5 10.5"/><path d="M4 19h16"/></svg>';

let noteSeq = 0;

function bookHtml(book) {
  const title = escapeHtml(book.title);
  const author = escapeHtml(book.author);
  const cover = book.cover
    ? `<div class="cover cover-img"><img src="${escapeHtml(book.cover)}" alt="Capa de ${title}, de ${author}" loading="lazy"></div>`
    : `<div class="cover ${paletteFor(book.id)}" role="img" aria-label="Capa de ${title}, de ${author}">
        <p class="c-author">${author}</p>
        <p class="c-title">${title}</p>
        <div class="c-foot"><span class="mark">AXIOSLAB</span><span class="rule"></span></div>
      </div>`;
  let download = "";
  if (book.download) {
    const meta = [book.download.format, book.download.size]
      .filter(Boolean)
      .join(" · ");
    const external = book.download.external
      ? ' target="_blank" rel="noopener noreferrer"'
      : " download";
    download = `<a class="dl" href="${escapeHtml(book.download.href)}"${external} aria-label="Baixar ${title}">${dlIcon}Download${meta ? ` <span class="fmt">${escapeHtml(meta)}</span>` : ""}</a>`;
  }
  let note = "";
  if (book.observacao) {
    noteSeq += 1;
    const noteId = `obs-${noteSeq}`;
    note = `<span class="note-wrap"><button type="button" class="note-btn" aria-label="Observação sobre este livro" aria-expanded="false" aria-describedby="${noteId}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="8" r=".6" fill="currentColor"/></svg></button><span class="note-pop" id="${noteId}" role="tooltip" hidden>${escapeHtml(book.observacao)}</span></span>`;
  }
  return `<article class="book" data-search="${escapeHtml(`${book.title} ${book.author}`.toLocaleLowerCase("pt-BR"))}">
      ${cover}
      <div class="title-row"><h3>${title}</h3>${note}</div>
      <p class="author">${author}</p>
      ${download}
    </article>`;
}

const pillsHtml = lists
  .map(
    (list) =>
      `<a class="pill" href="#${escapeHtml(list.id)}" data-target="${escapeHtml(list.id)}">${escapeHtml(list.title)} <span class="n">${list.books.length}</span></a>`,
  )
  .join("\n        ");

const sectionsHtml = lists
  .map(
    (list) => `<section class="shelf" id="${escapeHtml(list.id)}">
      <div class="shelf-head"><h2>${escapeHtml(list.title)}</h2><span class="count">${list.books.length} ${list.books.length === 1 ? "livro" : "livros"}</span></div>${list.description ? `
      <p class="shelf-note">${escapeHtml(list.description)}</p>` : ""}
      <div class="grid">
    ${list.books.map(bookHtml).join("\n    ")}
      </div>
    </section>`,
  )
  .join("\n    ");

const html = `<!doctype html>
<!-- GERADO por scripts/build-books.mjs a partir dos EPUBs em
     public/books/files/<lista>/ e das correções em
     content/books/<lista>/. Não edite à mão: rode pnpm books.
     Guia: docs/BIBLIOTECA.md -->
<html lang="pt-BR" data-theme="dark">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<meta name="color-scheme" content="dark" />
<script>(function(){var t="dark";try{var s=localStorage.getItem("axioslab-tema");if(s==="light"||s==="dark")t=s;}catch(e){}document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name="color-scheme"]');if(m)m.setAttribute("content",t);})();</script>
<meta name="description" content="Biblioteca do Axios Lab: livros organizados em listas, com capa, autor e download." />
<link rel="icon" href="data:," />
<title>Biblioteca — Axios Lab</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Serif:ital,wght@0,400;0,500;0,600;1,400&display=swap" rel="stylesheet">
<style>
  :root{
    --bg:#ffffff; --ink:#111312; --muted:#5c635e; --faint:#8a918b;
    --line:#dfe3df; --surface:#f2f4f1; --surface-2:#e9ede9;
    --accent:#b22235; --accent-deep:#8f1b2b; --accent-soft:rgba(178,34,53,.08);
    --bar:rgba(255,255,255,.82);
    --shadow:0 18px 34px -18px rgba(17,19,18,.45), 0 4px 10px -4px rgba(17,19,18,.25);
    --cover-shadow:0 10px 22px -12px rgba(17,19,18,.5), 0 2px 6px -2px rgba(17,19,18,.3);
  }
  :root[data-theme="dark"]{
      --bg:#0e100f; --ink:#eef1ee; --muted:#a7aea8; --faint:#767e77;
      --line:#2a2f2c; --surface:#171a18; --surface-2:#1e2220;
      --accent:#d93a52; --accent-deep:#f08a9b; --accent-soft:rgba(217,58,82,.14);
      --bar:rgba(14,16,15,.82);
      --shadow:0 18px 34px -16px rgba(0,0,0,.8), 0 4px 10px -4px rgba(0,0,0,.6);
      --cover-shadow:0 12px 24px -12px rgba(0,0,0,.85), 0 2px 6px -2px rgba(0,0,0,.7);
  }
  *{box-sizing:border-box}
  html{scroll-behavior:smooth}
  @media (prefers-reduced-motion: reduce){ html{scroll-behavior:auto} *{transition:none!important} }
  body{
    margin:0; background:var(--bg); color:var(--ink);
    font-family:"IBM Plex Sans",system-ui,sans-serif; font-size:16px; line-height:1.55;
    -webkit-font-smoothing:antialiased;
  }
  .wrap{max-width:1180px;margin:0 auto;padding:0 24px}
  @media (max-width:560px){ .wrap{padding:0 18px} }
  header.top{padding:56px 0 8px}
  .post-bar{margin-bottom:30px;padding-top:0}
  .kicker{
    font-family:"IBM Plex Mono",monospace;font-size:12px;letter-spacing:.22em;
    color:var(--accent);margin:0 0 14px;display:flex;align-items:center;gap:12px;
  }
  .kicker::after{content:"";height:1px;flex:0 0 44px;background:var(--accent);opacity:.55}
  h1{
    font-family:"IBM Plex Serif",serif;font-weight:500;letter-spacing:-.01em;
    font-size:clamp(44px,7vw,76px);line-height:1.02;margin:0 0 16px;
  }
  .lede{color:var(--muted);font-size:17px;max-width:560px;margin:0 0 26px}
  .meta-row{display:flex;flex-wrap:wrap;align-items:center;gap:10px 22px;margin-bottom:30px}
  .counts{font-family:"IBM Plex Mono",monospace;font-size:13px;color:var(--muted)}
  .counts b{color:var(--ink);font-weight:500}
  .search{margin-left:auto;position:relative}
  .search svg{position:absolute;left:14px;top:50%;transform:translateY(-50%);color:var(--faint);pointer-events:none}
  .search input{
    font:inherit;font-size:15px;color:var(--ink);background:var(--surface);
    border:1px solid var(--line);border-radius:999px;min-height:44px;
    padding:10px 18px 10px 42px;width:280px;outline:none;transition:border-color .15s,background .15s;
  }
  .search input::placeholder{color:var(--faint)}
  .search input:focus{border-color:var(--accent);background:var(--bg)}
  @media (max-width:680px){
    header.top{padding-top:38px}
    .search{margin-left:0;width:100%}
    .search input{width:100%}
  }
  .index-bar{
    position:sticky;top:0;z-index:20;background:var(--bar);
    backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
    border-top:1px solid var(--line);border-bottom:1px solid var(--line);
  }
  .index-inner{display:flex;flex-wrap:wrap;gap:8px;padding:12px 0}
  .pill{
    flex:0 0 auto;display:inline-flex;align-items:center;gap:8px;min-height:38px;
    font-size:14px;font-weight:500;color:var(--muted);text-decoration:none;
    border:1px solid var(--line);border-radius:999px;padding:7px 16px;
    transition:color .15s,border-color .15s,background .15s;
  }
  .pill .n{font-family:"IBM Plex Mono",monospace;font-size:11.5px;color:var(--faint)}
  .pill:hover{color:var(--ink);border-color:var(--faint)}
  .pill.active{color:#fff;background:var(--accent);border-color:var(--accent)}
  .pill.active .n{color:rgba(255,255,255,.75)}
  section.shelf{padding:52px 0 6px;scroll-margin-top:76px}
  .shelf-head{display:flex;align-items:baseline;gap:16px;flex-wrap:wrap;margin-bottom:26px}
  .shelf-head:has(+ .shelf-note){margin-bottom:8px}
  .shelf-note{color:var(--muted);font-size:15px;margin:0 0 26px;max-width:620px}
  .shelf-head h2{
    font-family:"IBM Plex Serif",serif;font-weight:500;letter-spacing:-.01em;
    font-size:clamp(30px,4.4vw,42px);line-height:1.1;margin:0;
  }
  .shelf-head .count{font-family:"IBM Plex Mono",monospace;font-size:13px;color:var(--faint)}
  .grid{
    display:grid;gap:34px 26px;
    grid-template-columns:repeat(auto-fill,minmax(184px,1fr));
    padding-bottom:30px;border-bottom:1px solid var(--line);
  }
  section.shelf:last-of-type .grid{border-bottom:none}
  @media (max-width:680px){
    .grid{grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:28px 18px}
    section.shelf{padding-top:40px;scroll-margin-top:128px}
  }
  .book{display:flex;flex-direction:column}
  .book[hidden]{display:none}
  .cover{
    position:relative;aspect-ratio:2/3;border-radius:6px 12px 12px 6px;overflow:hidden;
    box-shadow:var(--cover-shadow);color:#f4f1ea;
    display:flex;flex-direction:column;padding:16px 16px 14px 20px;
    transition:transform .25s ease,box-shadow .25s ease;
  }
  .book:hover .cover,.book:focus-within .cover{transform:translateY(-6px);box-shadow:var(--shadow)}
  .cover::before{
    content:"";position:absolute;inset:0 auto 0 0;width:9px;z-index:2;
    background:linear-gradient(90deg,rgba(0,0,0,.34),rgba(255,255,255,.14) 55%,rgba(0,0,0,.16));
  }
  .cover::after{
    content:"";position:absolute;inset:0;pointer-events:none;z-index:2;
    background:linear-gradient(115deg,rgba(255,255,255,.10),transparent 42%);
  }
  .cover-img{padding:0}
  .cover-img img{width:100%;height:100%;object-fit:cover;display:block}
  .cover .c-author{
    font-family:"IBM Plex Mono",monospace;font-size:10.5px;letter-spacing:.16em;
    text-transform:uppercase;opacity:.82;margin:0 0 10px;position:relative;z-index:1;
  }
  .cover .c-title{
    font-family:"IBM Plex Serif",serif;font-weight:500;position:relative;z-index:1;
    font-size:clamp(19px,1.9vw,23px);line-height:1.18;margin:0;
  }
  .cover .c-foot{margin-top:auto;position:relative;z-index:1;display:flex;align-items:center;gap:8px}
  .cover .c-foot .rule{height:1px;flex:1;background:currentColor;opacity:.4}
  .cover .c-foot .mark{font-family:"IBM Plex Mono",monospace;font-size:9.5px;letter-spacing:.2em;opacity:.75}
  .p-verde{background:#23443a}.p-vinho{background:#5d2230}.p-marinho{background:#22344e}
  .p-ocre{background:#8a6420}.p-ardosia{background:#3c4348}.p-ameixa{background:#46304e}
  .p-terra{background:#7c3f28}.p-carvao{background:#232323}.p-petroleo{background:#1f4a4a}
  .p-oliva{background:#55552c}.p-indigo{background:#2c2c54}.p-carmim{background:#7a1f2b}
  .p-areia{background:#c9b894;color:#2c2618}
  .p-papel{background:#e8e2d4;color:#2c2618}
  .p-azulclaro{background:#7d97a8;color:#16222b}
  .title-row{display:flex;align-items:flex-start;gap:2px;margin:16px 0 2px}
  .book h3{
    font-family:"IBM Plex Serif",serif;font-weight:500;font-size:17px;line-height:1.3;
    margin:0;flex:1;min-width:0;
  }
  /* observação do livro: ícone discreto ao lado do título, pop-up no
     hover (PC), no toque/clique (celular) e no foco do teclado */
  .note-wrap{position:relative;flex:0 0 auto}
  .note-btn{
    display:inline-flex;align-items:center;justify-content:center;
    width:40px;height:40px;margin:-9px -8px -9px 0;padding:0;
    background:none;border:none;border-radius:999px;cursor:pointer;
    color:var(--faint);transition:color .15s,background .15s;
  }
  .note-btn:hover,.note-btn[aria-expanded="true"]{color:var(--accent);background:var(--accent-soft)}
  .note-btn:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
  .note-pop{
    position:absolute;top:calc(100% + 2px);left:0;z-index:30;
    width:max-content;max-width:min(260px,calc(100vw - 36px));
    background:var(--surface);color:var(--ink);
    border:1px solid var(--line);border-radius:12px;
    box-shadow:var(--shadow);padding:10px 13px;
    font-size:13.5px;line-height:1.45;text-align:left;
  }
  .note-pop[hidden]{display:none}
  .book .author{color:var(--muted);font-size:14.5px;margin:0 0 12px}
  .dl{
    margin-top:auto;align-self:stretch;justify-content:center;display:inline-flex;align-items:center;gap:7px;
    min-height:40px;font-size:13px;font-weight:600;max-width:100%;text-decoration:none;
    color:var(--accent-deep);background:transparent;
    border:1px solid color-mix(in srgb,var(--accent) 45%,transparent);
    border-radius:999px;padding:8px 12px;white-space:nowrap;
    transition:background .15s,color .15s,border-color .15s;
  }
  @media (max-width:680px){
    .dl{font-size:12.5px;gap:6px;padding:8px 12px}
    .dl .fmt{font-size:10.5px}
  }
  .dl .fmt{font-family:"IBM Plex Mono",monospace;font-size:11px;font-weight:400;opacity:.75}
  .dl:hover{background:var(--accent);border-color:var(--accent);color:#fff}
  .dl:active{transform:translateY(1px)}
  .dl:focus-visible,.pill:focus-visible,.search input:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
  .empty{
    display:none;color:var(--muted);border:1px dashed var(--line);border-radius:16px;
    padding:34px 24px;text-align:center;margin:44px 0 10px;font-size:15px;
  }
  .empty.show{display:block}
  .empty b{color:var(--ink);font-family:"IBM Plex Serif",serif;font-weight:500;font-size:18px;display:block;margin-bottom:4px}
.post-bar{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:20px 0 0}
.post-pill{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:9px 18px;border:1px solid var(--line);border-radius:999px;background:color-mix(in srgb,var(--bg) 82%,transparent);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);color:var(--ink);font-family:var(--mono,"IBM Plex Mono",monospace);font-size:13px;font-weight:600;text-decoration:none;cursor:pointer}
.post-pill:hover{border-color:var(--accent);color:var(--accent-ink,var(--accent-deep,var(--accent)))}
.post-pill:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
</style>
</head>
<body>

<header class="top">
  <div class="wrap">
    <div class="post-bar">
  <a class="post-pill" href="/blog/">← Blog</a>
  <button type="button" class="post-pill" id="theme-toggle" aria-label="Alternar tema" aria-pressed="true"><span aria-hidden="true" id="theme-icon">☀</span><span id="theme-label">Tema claro</span></button>
</div>
    <p class="kicker">BIBLIOTECA</p>
    <h1>Biblioteca</h1>
    <p class="lede">Uma livraria digital: livros organizados em listas, com capa, título, autor e arquivo para baixar.</p>
    <div class="meta-row">
      <span class="counts"><b>${total}</b> ${total === 1 ? "livro" : "livros"} · <b>${lists.length}</b> ${lists.length === 1 ? "lista" : "listas"}</span>
      <label class="search">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>
        <input id="search" type="search" placeholder="Buscar por título ou autor" aria-label="Buscar por título ou autor" autocomplete="off">
      </label>
    </div>
  </div>
</header>

<nav class="index-bar" aria-label="Índice de listas">
  <div class="wrap"><div class="index-inner">
        ${pillsHtml}
  </div></div>
</nav>

<main class="wrap" id="shelves">
    ${sectionsHtml}
</main>

<div class="wrap">
  <div class="empty" id="empty">
    <b>Nada por aqui.</b>
    Nenhum livro com esse título ou autor nas listas.
  </div>
</div>


<script>
function norm(s){ return s.toLowerCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g,""); }

/* busca: filtra dentro das seções, esconde seção vazia */
var searchInput = document.getElementById("search");
var emptyEl = document.getElementById("empty");
searchInput.addEventListener("input", function(){
  var q = norm(searchInput.value.trim());
  var anyVisible = false;
  document.querySelectorAll("section.shelf").forEach(function(section){
    var visible = 0;
    section.querySelectorAll(".book").forEach(function(book){
      var match = !q || norm(book.dataset.search).indexOf(q) !== -1;
      book.hidden = !match;
      if (match) visible++;
    });
    section.style.display = visible ? "" : "none";
    if (visible) anyVisible = true;
  });
  emptyEl.classList.toggle("show", !anyVisible);
});

/* índice: destaca a seção atual na rolagem */
var pills = {};
document.querySelectorAll(".pill").forEach(function(p){ pills[p.dataset.target] = p; });
var spy = new IntersectionObserver(function(entries){
  entries.forEach(function(e){
    if (e.isIntersecting){
      Object.keys(pills).forEach(function(k){ pills[k].classList.toggle("active", k === e.target.id); });
    }
  });
}, { rootMargin: "-30% 0px -55% 0px" });
document.querySelectorAll("section.shelf").forEach(function(s){ spy.observe(s); });

/* observação do livro: hover/foco abre, clique fixa (celular),
   Esc ou clique fora fecha; só um pop-up aberto por vez */
var openNote = null; /* { wrap, btn, pop, pinned } */
function closeNote(){
  if (!openNote) return;
  openNote.pop.hidden = true;
  openNote.btn.setAttribute("aria-expanded", "false");
  openNote = null;
}
function showNote(wrap, pinned){
  var btn = wrap.querySelector(".note-btn");
  var pop = wrap.querySelector(".note-pop");
  if (openNote && openNote.wrap !== wrap) closeNote();
  pop.hidden = false;
  btn.setAttribute("aria-expanded", "true");
  /* não deixa o pop-up cortar nas bordas da tela */
  pop.style.left = "0px";
  var rect = pop.getBoundingClientRect();
  var shift = 0;
  if (rect.right > window.innerWidth - 12) shift = window.innerWidth - 12 - rect.right;
  if (rect.left + shift < 12) shift = 12 - rect.left;
  pop.style.left = shift + "px";
  openNote = { wrap: wrap, btn: btn, pop: pop, pinned: pinned };
}
document.querySelectorAll(".note-wrap").forEach(function(wrap){
  var btn = wrap.querySelector(".note-btn");
  wrap.addEventListener("mouseenter", function(){
    if (!openNote || openNote.wrap !== wrap) showNote(wrap, false);
  });
  wrap.addEventListener("mouseleave", function(){
    if (openNote && openNote.wrap === wrap && !openNote.pinned) closeNote();
  });
  btn.addEventListener("focus", function(){
    if (!openNote || openNote.wrap !== wrap) showNote(wrap, false);
  });
  wrap.addEventListener("focusout", function(e){
    if (openNote && openNote.wrap === wrap && !openNote.pinned &&
        !wrap.contains(e.relatedTarget)) closeNote();
  });
  btn.addEventListener("click", function(e){
    e.stopPropagation();
    if (openNote && openNote.wrap === wrap && openNote.pinned) closeNote();
    else showNote(wrap, true);
  });
  btn.addEventListener("keydown", function(e){
    if (e.key === "Escape" && openNote && openNote.wrap === wrap) closeNote();
  });
});
document.addEventListener("click", function(e){
  if (openNote && !openNote.wrap.contains(e.target)) closeNote();
});
document.addEventListener("keydown", function(e){
  if (e.key === "Escape") closeNote();
});
</script>
<script>
(function(){
  var btn=document.getElementById("theme-toggle");
  if(!btn)return;
  function sync(){
    var dark=document.documentElement.dataset.theme!=="light";
    btn.setAttribute("aria-pressed",dark?"true":"false");
    document.getElementById("theme-icon").textContent=dark?"☀":"☾";
    document.getElementById("theme-label").textContent=dark?"Tema claro":"Tema escuro";
    var m=document.querySelector('meta[name="color-scheme"]');
    if(m)m.setAttribute("content",dark?"dark":"light");
  }
  btn.addEventListener("click",function(){
    var next=document.documentElement.dataset.theme==="light"?"dark":"light";
    document.documentElement.dataset.theme=next;
    try{localStorage.setItem("axioslab-tema",next);}catch(e){}
    sync();
  });
  sync();
})();
</script>
</body>
</html>
`;

fs.mkdirSync(path.dirname(outputFile), { recursive: true });
fs.writeFileSync(outputFile, html);

console.log(
  `[biblioteca] ${total} livro(s) em ${lists.length} lista(s) -> ${path.relative(root, outputFile)}`,
);
