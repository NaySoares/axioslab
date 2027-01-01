# Axios Lab — site pessoal e blog de Elienai Soares

Site pessoal de Elienai Soares: um laboratório com blog, leituras e
projetos. Não é uma vitrine — é um caderno aberto de quem trabalha com
software.

- **Home**: apresentação, sobre, skills clicáveis (cada uma mostra onde
  foi usada), trajetória, educação, certificações e projetos, como
  registro pessoal. O currículo fica disponível em PDF.
- **Blog** (`/blog/`): no topo, o card fixo da **Biblioteca**, que abre
  a página própria dos livros (`/blog/biblioteca/`, listas com capa,
  autor e download, com busca); abaixo, os posts.

O site é 100% estático (exportação do Next.js): não há backend, banco nem
painel administrativo. Todo o conteúdo entra por commit.

## Stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion ·
react-markdown (remark-gfm + rehype-highlight) · pnpm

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
content/posts/     posts do blog em Markdown (um .md por post)
content/books/     correções dos livros da Biblioteca (um .json por livro)
docs/              DEPLOY.md, BIBLIOTECA.md, POSTS-PERSONALIZADOS.md
public/            imagens, capas, currículo (public/docs/) e livros (public/books/)
scripts/           build-books.mjs: gera os dados da Biblioteca dos EPUBs
src/app/           rotas: /, /blog/, /blog/biblioteca/, /blog/[slug]/, sitemap, robots, 404
src/components/    componentes da interface
src/data/          dados do site (experiências, skills, projetos, livros…)
src/lib/posts.ts   leitura dos posts em tempo de build
src/utils/         datas (pt-BR, sem bug de fuso) e skills
```

## Como publicar um post

1. Crie `content/posts/meu-post.md` (o nome do arquivo vira o endereço:
   `/blog/meu-post/`).
2. Coloque a capa em `public/posts/` (ex.: `public/posts/meu-post.jpg`).
3. Comece o arquivo com o cabeçalho abaixo e escreva em Markdown:

```markdown
---
title: "Título do post"
description: "Resumo de uma ou duas linhas, usado na listagem e no compartilhamento."
date: "2026-01-15"
cover: "/posts/meu-post.jpg"
subject: "Tecnologia"
skills: ["PostgreSQL", "Performance"]
---

Texto do post em Markdown, com **negrito**, listas, tabelas e blocos de código.
```

As categorias (`subject`) do filtro do blog são: `Tecnologia`,
`Curiosidades` e `Pensamentos`.

4. `pnpm build` para conferir e commit. A listagem, a página do post, os
   metadados de compartilhamento e o sitemap são gerados automaticamente.

## Como editar a Biblioteca (livros)

A Biblioteca (`/blog/biblioteca/`) é uma livraria digital: listas de
livros só com capa, título, autor e download — sem review nem nota.
Ninguém cadastra livro em código: `scripts/build-books.mjs` roda antes
de `pnpm dev`/`pnpm build` e gera `src/data/books.generated.json` a
partir dos EPUBs em `public/books/files/<lista>/` (título, autor, capa,
formato e tamanho extraídos do arquivo; a pasta é a lista) e dos
arquivos de correção em `content/books/<lista>/<slug>.json`, que vencem
o EPUB campo a campo e também representam sozinhos um livro sem
arquivo — inclusive com `link` externo de download, para não pesar o
site. A ordem das listas fica em `content/books/listas.json`. Guia
completo, com exemplos: [docs/BIBLIOTECA.md](docs/BIBLIOTECA.md). Os
slugs `biblioteca` e `estante` são reservados: um post não pode se
chamar `biblioteca.md` nem `estante.md` (a antiga Estante redireciona
para a Biblioteca).

## Placeholders para trocar

- **Posts de exemplo**: arquivos `content/posts/exemplo-*.md`, marcados com
  `[Exemplo]` no título.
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
