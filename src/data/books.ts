/**
 * BIBLIOTECA — livros organizados em listas (América, Europa, …),
 * exibidos em /blog/biblioteca/ só com capa, título, autor e download.
 *
 * Os dados NÃO são editados aqui: scripts/build-books.mjs gera
 * books.generated.json a partir dos EPUBs em
 * public/books/files/<lista>/ e dos arquivos de correção em
 * content/books/<lista>/. Guia completo em docs/BIBLIOTECA.md.
 */
import generated from "./books.generated.json";

export interface IBookDownload {
  href: string;
  /** true = link externo (nova aba); false = arquivo no próprio site. */
  external: boolean;
  format?: string;
  size?: string;
}

export interface IBook {
  id: string;
  title: string;
  author: string;
  /** Capa em public/; sem capa, a página desenha uma capa tipográfica. */
  cover?: string;
  /** Sem download, o livro aparece sem botão. */
  download?: IBookDownload;
}

export interface IBookList {
  id: string;
  title: string;
  books: IBook[];
}

export const bookLists: IBookList[] = generated.lists;

/** Todos os livros, sem repetir quem está em mais de uma lista. */
export const books: IBook[] = [
  ...new Map(
    bookLists.flatMap((list) => list.books).map((book) => [book.id, book]),
  ).values(),
];
