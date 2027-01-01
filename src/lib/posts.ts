import fs from "node:fs";
import path from "node:path";

/**
 * Posts do blog: arquivos Markdown em content/posts/, lidos em tempo de build.
 * Publicar um post novo = commitar um .md novo (e a capa em public/posts/).
 *
 * Frontmatter esperado:
 * ---
 * title: "Título do post"
 * description: "Resumo de uma ou duas linhas"
 * date: "2026-01-15"
 * cover: "/posts/minha-capa.jpg"
 * subject: "Tecnologia"  (categorias do filtro: Tecnologia, Curiosidades, Pensamentos)
 * tags: ["Tecnologia", "Indústria", "Brasil"]  (opcional; cada tag também entra no filtro)
 * skills: ["PostgreSQL", "Performance"]
 * readingMinutes: "14"  (opcional; sem ele, o tempo é estimado pelo tamanho do texto)
 * ---
 * Conteúdo em Markdown...
 *
 * O slug é o nome do arquivo (meu-post.md -> /blog/meu-post/).
 */
export interface IPost {
  slug: string;
  title: string;
  description: string;
  /** "AAAA-MM-DD" */
  date: string;
  cover: string;
  subject: string;
  /** Tags de filtro do post; o filtro da listagem encontra o post por qualquer uma. */
  tags: string[];
  skills: string[];
  content: string;
  readingMinutes: number;
}

const postsDir = path.join(process.cwd(), "content", "posts");

/** Slugs que são rotas próprias do blog, não posts (a Biblioteca e o redirecionamento da antiga Estante). */
const reservedSlugs = new Set(["biblioteca", "estante"]);

/**
 * Posts-exceção: aparecem na listagem como os outros (o .md alimenta título,
 * capa, data e tags), mas a página do post é um HTML literal e autocontido em
 * public/blog/<slug>/index.html, fora do layout padrão de post. A rota
 * dinâmica /blog/[slug] não gera página para esses slugs, para não concorrer
 * com o arquivo estático no mesmo caminho.
 */
export const standalonePostSlugs = new Set([
  "kindle-a-tela-que-ninguem-consegue-copiar",
  "curiosidades-dev-01",
]);

type FrontmatterValue = string | string[];

function parseFrontmatter(raw: string): {
  data: Record<string, FrontmatterValue>;
  content: string;
} {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { data: {}, content: raw };

  const data: Record<string, FrontmatterValue> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const separator = line.indexOf(":");
    if (separator === -1) continue;
    const key = line.slice(0, separator).trim();
    let value = line.slice(separator + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (value.startsWith("[") && value.endsWith("]")) {
      data[key] = value
        .slice(1, -1)
        .split(",")
        .map((item) => item.trim().replace(/^["']|["']$/g, ""))
        .filter(Boolean);
    } else if (key) {
      data[key] = value;
    }
  }
  return { data, content: raw.slice(match[0].length) };
}

function asString(value: FrontmatterValue | undefined, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function asList(value: FrontmatterValue | undefined): string[] {
  if (Array.isArray(value)) return value;
  if (typeof value === "string" && value) {
    return value.split(",").map((item) => item.trim()).filter(Boolean);
  }
  return [];
}

export function getAllPosts(): IPost[] {
  if (!fs.existsSync(postsDir)) return [];
  return fs
    .readdirSync(postsDir)
    .filter((file) => file.endsWith(".md") && !reservedSlugs.has(file.replace(/\.md$/, "")))
    .map((file) => {
      const slug = file.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(postsDir, file), "utf8");
      const { data, content } = parseFrontmatter(raw);
      const words = content.trim().split(/\s+/).filter(Boolean).length;
      const declaredMinutes = Number(asString(data.readingMinutes));
      return {
        slug,
        title: asString(data.title, slug),
        description: asString(data.description),
        date: asString(data.date, "1970-01-01"),
        cover: asString(data.cover, "/posts/post-01.jpg"),
        subject: asString(data.subject, "Tecnologia"),
        tags: asList(data.tags),
        skills: asList(data.skills),
        content,
        readingMinutes:
          declaredMinutes > 0
            ? declaredMinutes
            : Math.max(1, Math.round(words / 200)),
      } satisfies IPost;
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPostBySlug(slug: string): IPost | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}
