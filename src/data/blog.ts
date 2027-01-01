/**
 * BLOG — itens da seção blog.
 *
 * Cada item é um mini-site próprio em public/blog/<pasta>/index.html
 * (HTML autocontido, estilo próprio, fora do layout do site): o Kindle,
 * o JSON e a Biblioteca já são assim. Não há Markdown nem sistema de
 * slug: `href` é o caminho literal da página.
 *
 * Publicar item novo:
 * 1. Coloque a página em public/blog/<pasta>/index.html.
 * 2. Coloque a capa em public/posts/.
 * 3. Adicione a entrada aqui (a listagem ordena por data, mais novo
 *    primeiro; o sitemap sai desta lista).
 *
 * Item com `featured: true` (a Biblioteca) não entra na lista comum:
 * aparece como destaque separado, acima dos posts.
 * Como construir a página: docs/POSTS-PERSONALIZADOS.md.
 */
export interface IBlogItem {
  /** Caminho literal da página, ex.: "/blog/biblioteca/". */
  href: string;
  title: string;
  description: string;
  /** "AAAA-MM-DD" */
  date: string;
  /** Capa em public/, ex.: "/posts/minha-capa.svg". */
  cover: string;
  /** Tags de filtro; o filtro da listagem encontra o item por qualquer uma. */
  tags: string[];
  skills?: string[];
  /** Sem tempo de leitura (ex.: Biblioteca), o card não mostra. */
  readingMinutes?: number;
  /** Destaque separado acima da lista de posts (a Biblioteca). */
  featured?: boolean;
}

export const blogItems: IBlogItem[] = [
  {
    href: "/blog/biblioteca/",
    title: "Biblioteca",
    description:
      "Uma livraria digital: livros organizados em listas, com capa, título, autor e arquivo para baixar.",
    date: "2027-01-01",
    cover: "/posts/biblioteca.svg",
    // Sem tag: não é um post, então não entra nos filtros de tag.
    tags: [],
    featured: true,
  },
  {
    href: "/blog/kindle-a-tela-que-ninguem-consegue-copiar/",
    title: "Kindle: a tela que ninguém consegue copiar",
    description:
      "O aparelho é simples, a tela parece papel e a bateria dura semanas. Por trás dessa calma existe um dos monopólios mais silenciosos da tecnologia.",
    date: "2026-12-30",
    cover: "/posts/kindle-a-tela-que-ninguem-consegue-copiar.svg",
    tags: ["Tecnologia", "Indústria", "Brasil"],
    readingMinutes: 14,
  },
  {
    href: "/blog/curiosidades-dev-01/",
    title: "Por que arquivos JSON não aceitam comentários?",
    description:
      "JSON já aceitou comentários mas foram removidos de propósito pelo criador.",
    date: "2026-12-17",
    cover: "/posts/curiosidades-dev-01.svg",
    tags: ["Curiosidades", "Tecnologia"],
    skills: ["DevOps", "API"],
    readingMinutes: 5,
  },
].sort((a, b) => b.date.localeCompare(a.date));
