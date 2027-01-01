"use client";

/**
 * Biblioteca: listas editoriais de livros (América, Europa, …), cada uma
 * como uma seção da página, com busca por título/autor e índice em
 * pílulas fixo que acompanha a rolagem. Sem review, nota ou status:
 * capa, título, autor e download.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import type { IBookList } from "../../data";
import { BookCard } from "./BookCard";

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR");
}

export function BibliotecaList({ lists }: { lists: IBookList[] }) {
  const [query, setQuery] = useState("");
  const [activeList, setActiveList] = useState<string | null>(
    lists[0]?.id ?? null,
  );
  const sectionRefs = useRef(new Map<string, HTMLElement>());

  const visibleLists = useMemo(() => {
    const term = normalize(query.trim());
    if (!term) return lists;
    return lists
      .map((list) => ({
        ...list,
        books: list.books.filter((book) =>
          normalize(`${book.title} ${book.author}`).includes(term),
        ),
      }))
      .filter((list) => list.books.length > 0);
  }, [lists, query]);

  const totalBooks = useMemo(
    () =>
      new Set(lists.flatMap((list) => list.books).map((book) => book.id))
        .size,
    [lists],
  );
  const visibleBooks = useMemo(
    () =>
      new Set(
        visibleLists.flatMap((list) => list.books).map((book) => book.id),
      ).size,
    [visibleLists],
  );

  // Pílula ativa = seção que está passando pela faixa superior da tela.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveList(entry.target.id.replace(/^lista-/, ""));
          }
        }
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    for (const section of sectionRefs.current.values()) {
      observer.observe(section);
    }
    return () => observer.disconnect();
  }, [visibleLists]);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-geistMono text-xs text-textSecondary" aria-live="polite">
          {query.trim()
            ? `${visibleBooks} de ${totalBooks} ${totalBooks === 1 ? "livro" : "livros"}`
            : `${totalBooks} ${totalBooks === 1 ? "livro" : "livros"} em ${lists.length} ${lists.length === 1 ? "lista" : "listas"}`}
        </p>
        <label className="block sm:w-72">
          <span className="sr-only">Buscar na biblioteca</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar título ou autor…"
            className="min-h-11 w-full rounded-full border border-[#333]/70 bg-surface px-5 py-2 font-geistMono text-sm text-textPrimary placeholder:text-muted"
          />
        </label>
      </div>

      {visibleLists.length > 0 && (
        <nav
          aria-label="Listas da biblioteca"
          className="sticky top-16 z-40 -mx-4 mt-6 overflow-x-auto bg-[#0a0a0a]/85 px-4 py-3 backdrop-blur-md sm:-mx-8 sm:px-8 lg:-mx-16 lg:px-16"
        >
          <ul className="flex w-max gap-2">
            {visibleLists.map((list) => (
              <li key={list.id}>
                <a
                  href={`#lista-${list.id}`}
                  aria-current={activeList === list.id ? "true" : undefined}
                  className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 font-geistMono text-xs no-underline transition-colors ${
                    activeList === list.id
                      ? "border-torii bg-torii text-washi"
                      : "border-[#333]/70 text-textSecondary hover:border-[#555] hover:text-textPrimary"
                  }`}
                >
                  {list.title}
                  <span aria-hidden="true" className="opacity-70">
                    {list.books.length}
                  </span>
                  <span className="sr-only">
                    ({list.books.length}{" "}
                    {list.books.length === 1 ? "livro" : "livros"})
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {visibleLists.length === 0 ? (
        <p className="py-16 text-center font-body text-lg text-textSecondary">
          Nenhum livro encontrado para essa busca.
        </p>
      ) : (
        visibleLists.map((list) => (
          <section
            key={list.id}
            id={`lista-${list.id}`}
            ref={(element) => {
              if (element) sectionRefs.current.set(list.id, element);
              else sectionRefs.current.delete(list.id);
            }}
            aria-labelledby={`lista-${list.id}-titulo`}
            className="mt-14 scroll-mt-36 first:mt-10"
          >
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-[#2a2a2a]/80 pb-4">
              <h2
                id={`lista-${list.id}-titulo`}
                className="font-display text-3xl font-bold text-textPrimary md:text-4xl"
              >
                {list.title}
              </h2>
              <p className="font-geistMono text-xs uppercase tracking-[0.18em] text-textSecondary">
                {list.books.length}{" "}
                {list.books.length === 1 ? "livro" : "livros"}
              </p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
              {list.books.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}
