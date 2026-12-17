/**
 * ESTANTE — livros que li ou estou lendo.
 *
 * Como editar (sem tocar em nenhum outro arquivo):
 * 1. Troque as entradas de EXEMPLO abaixo pelos livros reais.
 * 2. Coloque a capa em public/books/ (ex.: public/books/meu-livro.jpg)
 *    e aponte `cover` para "/books/meu-livro.jpg".
 * 3. Coloque o arquivo para download em public/books/files/
 *    e aponte `downloadUrl` para "/books/files/meu-livro.pdf".
 *    Enquanto `downloadUrl` estiver vazio, o site mostra "Download em breve".
 * 4. `rating` é a sua nota de 0 a 5 (aceita meio ponto, ex.: 4.5).
 * 5. `status`: "lido" ou "lendo".
 * 6. `addedAt` ("AAAA-MM-DD") alimenta a ordenação "mais recentes"
 *    da página da Estante (/blog/estante/). Sem ele, vale a ordem da lista.
 */
export interface IBook {
  id: string;
  title: string;
  author: string;
  status: "lido" | "lendo";
  /** Nota de 0 a 5, aceita meio ponto. */
  rating: number;
  /** Pequeno comentário seu sobre o livro. */
  comment: string;
  /** Capa em public/, ex.: "/books/meu-livro.jpg". */
  cover: string;
  /** Arquivo em public/, ex.: "/books/files/meu-livro.pdf". Vazio = "em breve". */
  downloadUrl: string;
  /** Quando entrou na estante, "AAAA-MM-DD" (ordenação "mais recentes"). */
  addedAt?: string;
}

export const booksIntro =
  "Ler é parte do meu trabalho, não um intervalo dele. Aqui ficam os livros que li ou estou lendo, com a nota que dei e o que ficou de cada um — e, quando o livro é meu, o download direto.";

export const books: IBook[] = [
  {
    id: "exemplo-1",
    title: "Livro de exemplo — substitua",
    author: "Autor de exemplo",
    status: "lido",
    rating: 5,
    comment:
      "Comentário de exemplo: troque por duas ou três linhas sobre o que este livro mudou no seu jeito de pensar ou de trabalhar.",
    cover: "/books/exemplo-1.svg",
    downloadUrl: "",
    addedAt: "2026-12-01",
  },
  {
    id: "exemplo-2",
    title: "Outro livro de exemplo — substitua",
    author: "Autor de exemplo",
    status: "lendo",
    rating: 4.5,
    comment:
      "Comentário de exemplo: como está sendo a leitura até aqui e para quem você indicaria.",
    cover: "/books/exemplo-2.svg",
    downloadUrl: "",
    addedAt: "2026-12-10",
  },
  {
    id: "exemplo-3",
    title: "Terceiro livro de exemplo — substitua",
    author: "Autor de exemplo",
    status: "lido",
    rating: 4,
    comment:
      "Comentário de exemplo: o capítulo ou a ideia que você mais revisita depois de terminar.",
    cover: "/books/exemplo-3.svg",
    downloadUrl: "",
    addedAt: "2026-11-20",
  },
];
