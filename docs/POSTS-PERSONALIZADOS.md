# Posts personalizados — como construir

Diretriz para os itens do blog. Escrita a partir do que foi feito nos
dois primeiros: o artigo do Kindle
(`/blog/kindle-a-tela-que-ninguem-consegue-copiar/`) e o do JSON
(`/blog/curiosidades-dev-01/`). A Biblioteca (`/blog/biblioteca/`)
segue o mesmo modelo, gerada por script (docs/BIBLIOTECA.md).

## O modelo: todo item é um mini-site

Não existe mais post comum em Markdown nem sistema de slug. **Cada item
da seção blog é uma página web própria** — um mini-site autocontido em
`public/blog/<pasta>/index.html`, com estilo e interativos próprios,
sem seguir o padrão visual do site. O "post personalizado" deixou de
ser exceção: é o formato de todo item. Mesmo um texto só corrido entra
como página própria, seguindo o padrão visual abaixo.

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
- **Botão de voltar** ("← Blog", para `/blog/`) e **alternância de tema**
  no topo, em pílulas translúcidas com blur. O tema padrão é **escuro**
  (como o site), sem seguir o aparelho; o leitor pode trocar para claro e
  a escolha fica salva em `localStorage` na chave `axioslab-tema`,
  compartilhada entre todos os itens. Mecanismo: `data-theme="dark"|"light"`
  no `<html>`, variáveis CSS por `:root[data-theme="dark"]`, script no
  `<head>` antes do CSS para não piscar o tema errado.
- Página responsiva, legível no celular sem rolagem lateral.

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
no campo `readingMinutes` da entrada em `src/data/blog.ts` — os dois
iguais. Item que não é texto (ex.: Biblioteca) não tem `readingMinutes`.

## Mecânica no repositório

Três peças, sempre juntas:

1. **A página:** HTML autocontido (CSS e JS embutidos, fontes do Google
   Fonts) em `public/blog/<pasta>/index.html`. Como o site é export
   estático, essa rota serve o arquivo direto. Sem navbar/footer do
   site — a página tem barra própria. O nome da pasta é o endereço
   (`/blog/<pasta>/`); não há registro de slug em lugar nenhum.
2. **A listagem:** uma entrada em `src/data/blog.ts` — `href` literal
   da página, título, descrição igual à linha de apoio, data, capa,
   tags e `readingMinutes`. A listagem ordena por data e o sitemap sai
   dessa lista. Não há arquivo `.md` de listagem.
3. **A capa:** SVG tipográfico em `public/posts/<pasta>.svg`, nas cores da
   página (painel escuro, título em Plex Serif, acento vermelho).

Tags: o filtro do blog encontra o item por qualquer tag da entrada.
Reuse as categorias que já existem; categoria nova só se o tema
realmente pedir.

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
- [ ] Entrada em `src/data/blog.ts` com o `href` certo; item aparece uma
      vez só na listagem e é encontrado pelo filtro de cada tag.
- [ ] CI verde no PR. Sem merge e sem deploy — são do Elienai.
