#!/usr/bin/env node
/**
 * BIBLIOTECA — gera src/data/books.generated.json a partir de duas fontes:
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
 * Ordem e títulos das listas: content/books/listas.json
 * ([{ "id": "america", "title": "América" }, ...]). Lista encontrada sem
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
const outputFile = path.join(root, "src", "data", "books.generated.json");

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
    books: books
      .filter((entry) => entry.listIds.includes(list.id))
      .map((entry) => entry.book)
      .sort((a, b) => a.title.localeCompare(b.title, "pt-BR")),
  }))
  .filter((list) => list.books.length > 0);

fs.mkdirSync(path.dirname(outputFile), { recursive: true });
fs.writeFileSync(outputFile, `${JSON.stringify({ lists }, null, 2)}\n`);

const total = new Set(books.map((entry) => entry.book.id)).size;
console.log(
  `[biblioteca] ${total} livro(s) em ${lists.length} lista(s) -> ${path.relative(root, outputFile)}`,
);
