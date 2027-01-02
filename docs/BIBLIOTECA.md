# Biblioteca — como adicionar e corrigir livros

A Biblioteca (`/blog/biblioteca/`) é uma livraria digital: livros
organizados em listas (América, Europa, África, Ásia, …), exibidos só
com capa, título, autor e botão de download. Não há review, nota nem
status de leitura.

Na listagem do blog, a Biblioteca não é um post comum: marcada com
`featured: true` em `src/data/blog.ts`, ela aparece como destaque fixo
acima da lista de posts, separada deles, e sem tag — não entra nos
filtros de tag do blog. Como todo item do blog, ela é
um mini-site: uma página web
autocontida em `public/blog/biblioteca/index.html`, com estilo próprio
(IBM Plex, tema escuro por padrão com alternância para claro salva
em `localStorage` na chave `axioslab-tema`, acento vermelho `#B22235`,
botão de voltar para `/blog/` no topo), fora
do padrão visual do site e sem rota Next. A diferença é que ninguém
escreve esse HTML à mão: um script (`scripts/build-books.mjs`, sem
dependências) roda antes de `pnpm dev` e `pnpm build` e gera a página
a partir de duas fontes que se combinam:

1. **EPUBs** em `public/books/files/<lista>/<slug>.epub` — título,
   autor, capa embutida, formato e tamanho são extraídos dos metadados
   do próprio arquivo. A pasta é a lista do livro.
2. **Arquivos de correção** em `content/books/<lista>/<slug>.json` —
   a correção vence o EPUB campo a campo; o que faltar vem do EPUB.
   Sem EPUB, o JSON sozinho representa o livro na biblioteca, com a
   mesma aparência dos demais.

O HTML gerado fica commitado (como os outros mini-sites) e é
regenerado a cada dev/build — não edite à mão; para mudar o visual da
página, edite o template dentro de `scripts/build-books.mjs`.

## Adicionar um livro só com o EPUB

Solte o arquivo na pasta da lista, com nome em slug (minúsculas, sem
acento, hífens):

```
public/books/files/america/dom-casmurro.epub
```

Pronto. No próximo build o livro aparece em América com o título, o
autor e a capa que estão dentro do EPUB, e o botão mostra formato e
tamanho reais do arquivo. A capa extraída vai para
`public/books/covers/generated/` (fora do git, regenerada no build).

## Adicionar um livro sem arquivo (só correção)

Para representar um livro que não está no site, crie o JSON completo
na pasta da lista:

```json
// content/books/america/dom-casmurro.json
{
  "title": "Dom Casmurro",
  "author": "Machado de Assis",
  "cover": "/books/capas/dom-casmurro.jpg"
}
```

Sem `file` e sem `link`, o livro aparece sem botão de download — nada
de "em breve". Sem `cover`, a página desenha uma capa tipográfica com
título e autor.

## Download externo com `link`

Manter muitos livros no site pesa (cada EPUB entra no repositório e no
deploy). Com o campo `link`, o botão aponta para uma URL externa, em
nova aba, em vez de um arquivo local:

```json
// content/books/europa/dom-quixote.json
{
  "title": "Dom Quixote",
  "author": "Miguel de Cervantes",
  "cover": "/books/capas/dom-quixote.jpg",
  "link": "https://exemplo.org/dom-quixote.epub",
  "format": "EPUB",
  "size": "2,1 MB"
}
```

`format` e `size` são opcionais e só enfeitam o botão
("Download — EPUB · 2,1 MB"). Se o livro tiver EPUB local **e** `link`,
o `link` vence: o botão usa a URL externa e o arquivo local nem
precisa existir.

## Corrigir metadado sujo

EPUB convertido ou de fonte informal pode vir com título em caixa
alta, autor invertido ("Assis, Machado de") ou capa ruim. Crie um JSON
com o mesmo slug do EPUB, só com o que quer sobrescrever:

```json
// content/books/america/dom-casmurro.json
// (ao lado de public/books/files/america/dom-casmurro.epub)
{
  "author": "Machado de Assis"
}
```

O resto (título, capa, formato, tamanho) continua vindo do EPUB.

O campo `file` aponta o download para um arquivo local fora da
convenção de pastas — por exemplo, um EPUB antigo na raiz de
`public/books/files/`. Se for um `.epub`, os metadados são lidos dele
do mesmo jeito. É o caso do primeiro livro da biblioteca:

```json
// content/books/america/as-vacas-nao-me-olham-mais-na-cara.json
{
  "author": "Dora Freid",
  "cover": "/books/capa_as_vacas_nao_me_olham_mais_na_cara.jpg",
  "file": "/books/files/as_vacas_nao_me_olham_mais_na_cara.epub"
}
```

(O EPUB traz "Dora Freind" nos metadados; a correção fixa o nome, e o
título e o tamanho vêm do arquivo.)

## Observação sobre o livro

O campo `observacao` deixa um aviso curto no card: um ícone discreto
ao lado do título que abre um pop-up com o texto — no hover no PC, no
toque no celular e pelo teclado. Serve para coisas como idioma ou
origem da versão:

```json
{
  "title": "The Left Hand of Darkness",
  "author": "Ursula K. Le Guin",
  "observacao": "Livro em inglês, não existe tradução brasileira"
}
```

Outro exemplo: `"observacao": "Versão feita por fã"`. É texto puro
(nunca HTML) e só existe na correção — não vem do EPUB. Sem o campo
(ou com ele vazio), nenhum ícone aparece.

## Um livro em mais de uma lista

O campo `lists` recebe nomes de listas e substitui a pasta como
destino do livro:

```json
{
  "title": "Dom Casmurro",
  "author": "Machado de Assis",
  "lists": ["América", "Essenciais"]
}
```

O livro aparece nas duas listas. Nome de lista ainda não cadastrado
cria a lista automaticamente (entra no fim da página).

## Criar uma lista nova

A ordem, os títulos e as descrições das listas ficam em
`content/books/listas.json`:

```json
[
  { "id": "america", "title": "América", "description": "Uma seleção do continente — do romance brasileiro ao realismo mágico." },
  { "id": "europa", "title": "Europa" },
  { "id": "africa", "title": "África" },
  { "id": "asia", "title": "Ásia" }
]
```

O `id` é o nome da pasta (`public/books/files/<id>/` e
`content/books/<id>/`). Para uma lista nova, adicione a entrada aqui
(na posição em que ela deve aparecer) e crie as pastas com os livros.
Lista sem nenhum livro não aparece na página. Pasta encontrada sem
cadastro entra no fim, com o título derivado do nome da pasta. O campo
`description` é opcional: é a frase exibida abaixo do título da lista;
sem ele, nenhum parágrafo aparece.

## Capas: manual, extraída ou tipográfica

Nesta ordem:

1. **Manual** — campo `cover` da correção, apontando para uma imagem
   em `public/` (ex.: `/books/capas/dom-casmurro.jpg`).
2. **Extraída** — a capa embutida no EPUB, salva em
   `public/books/covers/generated/<slug>.<ext>` durante o build.
3. **Tipográfica** — sem imagem nenhuma, a página desenha uma capa
   com título e autor sobre uma cor sóbria derivada do slug.

## Campos da correção (referência)

| Campo    | Tipo     | Para quê                                              |
| -------- | -------- | ----------------------------------------------------- |
| `title`  | texto    | Título exibido                                        |
| `author` | texto    | Autor exibido                                         |
| `cover`  | texto    | Capa em `public/` (ex.: `/books/capas/livro.jpg`)     |
| `file`   | texto    | Arquivo local de download (ex.: `/books/files/x.epub`)|
| `link`   | texto    | URL externa de download; vence o `file`               |
| `format` | texto    | Formato no botão (ex.: `"EPUB"`); deduzido do `file`  |
| `size`   | texto    | Tamanho no botão (ex.: `"1,3 MB"`); medido do EPUB    |
| `lists`  | lista    | Nomes das listas do livro; substitui a pasta          |
| `observacao` | texto | Aviso curto no card (ícone + pop-up); só na correção |

Todos são opcionais. O que a correção não disser vem do EPUB; o que
nenhum dos dois disser simplesmente não aparece (sem capa vira capa
tipográfica, sem download some o botão).
