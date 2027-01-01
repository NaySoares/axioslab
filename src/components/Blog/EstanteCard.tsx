import Image from "next/image";
import Link from "next/link";
import { bookLists, books } from "../../data";
import { Reveal } from "../Reveal";

/**
 * Card fixo da Biblioteca na listagem do blog, com cara de post.
 * Os livros em si moram na página própria (/blog/biblioteca/),
 * para a listagem continuar leve com 10 ou com 100 livros.
 */
export function BibliotecaCard() {
  const covers = books.filter((book) => book.cover).slice(0, 4);
  return (
    <Reveal>
      <Link
        href="/blog/biblioteca/"
        aria-label="Abrir a Biblioteca: livros organizados em listas, com download"
        className="group grid overflow-hidden rounded-xl border border-[#2a2a2a]/80 bg-elevated/95 no-underline transition-colors hover:border-[#404040] sm:grid-cols-[280px_1fr]"
      >
        <span className="relative flex min-h-44 items-end justify-center gap-3 overflow-hidden bg-surface px-6 pt-8 sm:min-h-full">
          {covers.map((book, index) => (
            <span
              key={book.id}
              className={`relative aspect-2/3 w-16 shrink-0 overflow-hidden rounded-t-md shadow-lg transition-transform duration-500 group-hover:-translate-y-1 sm:w-18 ${
                index % 2 ? "translate-y-2" : ""
              }`}
            >
              <Image
                fill
                sizes="72px"
                src={book.cover as string}
                alt=""
                className="object-cover"
              />
            </span>
          ))}
        </span>
        <span className="flex flex-col p-5 font-geistMono sm:p-6">
          <span className="flex flex-wrap items-center gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-torii">
              Biblioteca
            </span>
            <span className="rounded-md border border-[#404040]/50 bg-[#262626] px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-textSecondary">
              Fixo
            </span>
          </span>
          <span className="mt-2 block font-display text-2xl font-bold leading-snug text-textPrimary md:text-3xl">
            Biblioteca
          </span>
          <span className="mt-2 block max-w-xl text-sm leading-relaxed text-textSecondary">
            Livros organizados em listas — capa, autor e download, sem
            review.
          </span>
          <span className="mt-4 block text-xs text-textSecondary">
            {books.length} {books.length === 1 ? "livro" : "livros"} em{" "}
            {bookLists.length}{" "}
            {bookLists.length === 1 ? "lista" : "listas"}
            <span aria-hidden="true" className="ml-2 text-textPrimary">→</span>
          </span>
        </span>
      </Link>
    </Reveal>
  );
}
