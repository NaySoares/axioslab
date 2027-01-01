# Axios Lab — site pessoal e blog de Elienai Soares

Site pessoal de Elienai Soares: um laboratório com blog, leituras e
projetos. Não é uma vitrine — é um caderno aberto de quem trabalha com
software.

- **Home**: apresentação, sobre, skills clicáveis (cada uma mostra onde
  foi usada), trajetória, educação, certificações e projetos, como
  registro pessoal. O currículo fica disponível em PDF.
- **Blog** (`/blog/`): lista de itens, e cada item é um **mini-site**
  próprio em `public/blog/<pasta>/index.html` — página web autocontida,
  com estilo próprio, fora do padrão do site. Kindle, JSON e Biblioteca
  já são assim. Não há Markdown nem sistema de slug.

O site é 100% estático (exportação do Next.js): não há backend, banco nem
painel administrativo. Todo o conteúdo entra por commit.

## Stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion ·
pnpm

## Como rodar

Pré-requisitos: Node.js 20+ e pnpm 10 (`corepack enable` ativa o pnpm na
versão fixada no `package.json`).

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm lint
pnpm typecheck
pnpm build      # gera a exportação estática em out/
```

## Estrutura

```
content/books/     correções dos livros da Biblioteca (um .json por livro)
docs/              DEPLOY.md, BIBLIOTECA.md, POSTS-PERSONALIZADOS.md
public/blog/       mini-sites dos itens do blog (um index.html por item)
public/            imagens, capas, currículo (public/docs/) e livros (public/books/)
scripts/           build-books.mjs: gera o mini-site da Biblioteca dos EPUBs
src/app/           rotas: /, /blog/, sitemap, robots, 404
src/components/    componentes da interface
src/data/          dados do site (experiências, skills, projetos, blog…)
src/data/blog.ts   itens da listagem do blog (href literal de cada mini-site)
src/utils/         datas (pt-BR, sem bug de fuso) e skills
```

## Como publicar um item do blog

Cada item é um mini-site: uma página web própria, sem seguir o padrão
visual do site. Em 3 passos:

1. Coloque a página autocontida em `public/blog/<pasta>/index.html`
   (CSS e JS embutidos; o endereço vira `/blog/<pasta>/`).
2. Coloque a capa da listagem em `public/posts/`.
3. Adicione a entrada em `src/data/blog.ts` (`href` literal, título,
   descrição, data, capa, tags e, se for texto, `readingMinutes`).

A listagem ordena por data e o sitemap sai dessa lista. A Biblioteca é
a exceção visual: marcada com `featured: true` em `src/data/blog.ts`,
ela aparece como destaque fixo acima da lista de posts, separada deles
(com busca ou filtro ativo, entra nos resultados se combinar). Como construir
a página no padrão visual dos posts: [docs/POSTS-PERSONALIZADOS.md](docs/POSTS-PERSONALIZADOS.md).

## Como editar a Biblioteca (livros)

A Biblioteca (`/blog/biblioteca/`) é uma livraria digital: listas de
livros só com capa, título, autor e download — sem review nem nota.
Ninguém cadastra livro em código: `scripts/build-books.mjs` roda antes
de `pnpm dev`/`pnpm build` e gera o mini-site
`public/blog/biblioteca/index.html` a partir dos EPUBs em `public/books/files/<lista>/` (título, autor, capa,
formato e tamanho extraídos do arquivo; a pasta é a lista) e dos
arquivos de correção em `content/books/<lista>/<slug>.json`, que vencem
o EPUB campo a campo e também representam sozinhos um livro sem
arquivo — inclusive com `link` externo de download, para não pesar o
site. A ordem das listas fica em `content/books/listas.json`. Guia
completo, com exemplos: [docs/BIBLIOTECA.md](docs/BIBLIOTECA.md). A
antiga Estante (`/blog/estante/`) é um arquivo estático que redireciona
para a Biblioteca.

## Placeholders para trocar

- **Link do SalgaApp**: `https://salgaapp.example.com` (fictício, marcado
  "em breve") em `src/data/professional.ts` e `src/data/project.ts`.

## Currículo

Os links "Currículo em PDF" apontam para `public/docs/elienai_soares_cv.pdf`.
Para atualizar, substitua esse arquivo mantendo o nome.

## Deploy

Passo a passo completo, com prós e contras de cada caminho, em
[docs/DEPLOY.md](docs/DEPLOY.md). Resumo: **Vercel** é o caminho
recomendado para este site (deploy automático a cada push, preview por PR,
HTTPS e domínio sem esforço); **S3 + CloudFront** também funciona porque a
exportação é estática, e faz sentido se a preferência for manter tudo na AWS.
