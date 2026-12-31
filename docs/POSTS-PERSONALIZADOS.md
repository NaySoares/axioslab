# Posts personalizados — como construir

Diretriz para os posts do blog que fogem do formato comum. Escrita a partir
do que foi feito nos dois primeiros: o artigo do Kindle
(`/blog/kindle-a-tela-que-ninguem-consegue-copiar/`) e o do JSON
(`/blog/curiosidades-dev-01/`).

## O que é um post personalizado

Um **post comum** é um arquivo Markdown em `content/posts/` renderizado pelo
layout padrão do blog. Serve para a maioria dos textos.

Um **post personalizado** é uma página standalone, com estilo e interativos
próprios, fora do layout padrão. É a exceção, não a regra. Use quando o texto
pede mais do que texto corrido: ilustrações no meio, um laboratório
interativo, pop-ups de fontes e termos, uma abertura de artigo. Se o post é
só texto, ele é comum.

## Fluxo de trabalho

1. O texto é escrito e editado primeiro, fora do site. Texto editado pelo
   Elienai entra **sem reescrita** — só marcação e estrutura visual.
2. O artigo é gerado como página/quadro para avaliação **antes** de qualquer
   PR. Ajustes de texto, legenda e cor acontecem nessa etapa.
3. Aprovado, a página aprovada entra no repositório como HTML autocontido e
   abre-se a PR.
4. Merge e deploy são do Elienai. A PR fica esperando a conferência dele no
   preview, nos dois esquemas (claro e escuro) e no celular.

## Estrutura da página

O padrão é o do artigo do Kindle:

- **Abertura:** kicker (categoria/tema em mono, caixa alta), título grande,
  linha de apoio, data e tempo de leitura.
- **Barra superior** fixa, translúcida com blur e borda inferior, com o
  índice de seções.
- **Índice de seções numeradas** que destaca conforme a posição de leitura e
  **desmarca ao voltar** — o destaque reflete onde o leitor está, não acumula.
- **Seções numeradas** ao longo do texto, com os mesmos títulos do índice.
- **Ilustração** quando o tema pede, com legenda curta. Desenho no estilo da
  página (SVG no próprio HTML funciona bem); nada de foto de banco genérica.
- **Interativo/laboratório** quando servir ao tema — um bem feito basta.
  Ele tem que ensinar algo do texto, não decorar.
- **Pop-ups de fontes `[n]` e de termos** ao passar o mouse ou tocar, sem
  sair do ponto do texto. No celular, o primeiro toque abre o pop-up e o
  segundo segue o link.
- **Fontes no fim**, com os links reais das páginas consultadas. Nada de link
  inventado; citação de fonte secundária é declarada como tal.
- **Claro/escuro seguindo o sistema** do visitante, e página responsiva,
  legível no celular sem rolagem lateral.

## Identidade visual

Fontes:

- **IBM Plex Serif** — títulos.
- **IBM Plex Sans** — corpo do texto.
- **IBM Plex Mono** — kicker, metadados, rótulos, código.

Paleta base:

| Uso | Claro | Escuro |
| --- | --- | --- |
| Fundo | `#ffffff` | `#0e100f` |
| Tinta | `#111312` | `#eef1ee` |
| Texto secundário | `#5b625e` | `#a7b0a9` |
| Linha/borda | `#dfe3df` | `#2a2f2c` |
| Superfície suave | `#f2f4f1` | `#171a18` |
| Card | `#ffffff` | `#151816` |
| Teal | `#0e7c7b` | `#3ec6c2` |
| Teal suave | `#e3f0ee` | `#14302e` |
| Painel escuro | `#101312` com tinta `#f4f5f3` | idem |

Acento: o **vermelho principal do site, `#B22235`**, com variações derivadas:

- `#B22235` — acento principal (marcadores, destaques, carimbos).
- `#8f1b2b` — texto de acento sobre fundo claro.
- `#d93a52` — acento no esquema escuro.
- `#f08a9b` — texto de acento no esquema escuro e sobre painéis escuros
  (laboratório, bloco de código, ilustração).

Formas: cards com raio de 18px, superfícies internas com 14px, botões e
filtros em pílula.

Nota histórica: o post do Kindle nasceu com acento laranja (`#e85d04`) e foi
copiado literal para o site, então ele mantém o laranja. Posts
personalizados novos usam o vermelho `#B22235`.

## Tempo de leitura

Palavras do corpo do artigo, **sem a lista de fontes**, divididas por
200 palavras/minuto, arredondado. O valor aparece no cabeçalho da página e
no campo `readingMinutes` do arquivo de listagem — os dois iguais.

## Mecânica no repositório

Quatro peças, sempre juntas:

1. **A página:** HTML autocontido (CSS e JS embutidos, fontes do Google
   Fonts) em `public/blog/<slug>/index.html`. Como o site é export estático,
   essa rota serve o arquivo direto. Sem navbar/footer do site — a página tem
   barra própria.
2. **O slug** entra em `standalonePostSlugs`, em `src/lib/posts.ts`, para a
   rota dinâmica `/blog/[slug]` não gerar uma página concorrente.
3. **A listagem:** `content/posts/<slug>.md` alimenta só a listagem do blog —
   título, descrição igual à linha de apoio da página, data, capa,
   `readingMinutes` e tags. O corpo do `.md` é só um comentário apontando
   para o HTML standalone e para esta diretriz.
4. **A capa:** SVG tipográfico em `public/posts/<slug>.svg`, nas cores da
   página (painel escuro, título em Plex Serif, acento vermelho).

Tags: o frontmatter aceita `tags: [...]` e o filtro do blog encontra o post
por qualquer uma delas, mantendo o `subject` dos posts antigos. Reuse as
categorias que já existem; categoria nova só se o tema realmente pedir.

### Cuidado: `generateStaticParams` vazio

Se todos os posts do blog forem standalone, a rota dinâmica fica sem nenhum
slug para gerar, e com `output: "export"` o Next trata a lista vazia como
`generateStaticParams` ausente e **quebra o build**. A correção já está em
`src/app/blog/[slug]/page.tsx`: nesse caso, a rota gera um placeholder
`__placeholder__` que responde `notFound()`, não entra na listagem e sai
sozinho assim que houver um post comum. Não remova isso sem testar o build
com todos os posts standalone.

## Checklist antes de abrir a PR

- [ ] Artigo avaliado e aprovado como página/quadro antes da PR.
- [ ] Texto exatamente como editado, sem reescrita de frases.
- [ ] Título, linha de apoio, data e tempo de leitura no cabeçalho.
- [ ] Descrição da listagem igual à linha de apoio; `readingMinutes` igual
      ao cabeçalho.
- [ ] Índice destaca conforme a posição e desmarca ao voltar.
- [ ] Ilustração com legenda; interativo testado na lógica.
- [ ] Pop-ups de fontes/termos abrem sem sair do ponto; fontes com links
      reais no fim.
- [ ] Acento vermelho `#B22235` e variações, nenhum laranja sobrando.
- [ ] Claro e escuro conferidos; celular sem rolagem lateral.
- [ ] Slug em `standalonePostSlugs`; post aparece uma vez só na listagem e é
      encontrado pelo filtro de cada tag.
- [ ] CI verde no PR. Sem merge e sem deploy — são do Elienai.
