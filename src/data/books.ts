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
  "Ler é parte do meu trabalho, não um intervalo dele. Aqui ficam os livros que li ou estou lendo, com a nota que dei e o que ficou de cada um.";

export const books: IBook[] = [
  {
    id: "as_vacas_nao_me_olham_mais_na_cara",
    title: "As vacas não me olham mais na cara",
    author: "Dora Freid",
    status: "lido",
    rating: 4,
    comment:
      "Uma historia contada pela ótica de uma criança em seu descobrimento de mundo, nos leva a refletir sobre negligência, solidão e a falta de cuidado na infância.",
    cover: "/books/capa_as_vacas_nao_me_olham_mais_na_cara.jpg",
    downloadUrl: "/books/files/as_vacas_nao_me_olham_mais_na_cara.epub",
    addedAt: "2026-12-17",
  }
];
