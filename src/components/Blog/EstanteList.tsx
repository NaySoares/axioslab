"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import type { IBook } from "../../data";
import { BookCard } from "./BookCard";

type StatusFilter = "todos" | "lido" | "lendo";
type SortOrder = "recentes" | "nota" | "titulo";

const statusOptions: { value: StatusFilter; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "lido", label: "Lidos" },
  { value: "lendo", label: "Lendo agora" },
];

export function EstanteList({ books }: { books: IBook[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<StatusFilter>("todos");
  const [sort, setSort] = useState<SortOrder>("recentes");

  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase("pt-BR");
    const result = books.filter((book) => {
      const matchesStatus = status === "todos" || book.status === status;
      const haystack = [book.title, book.author, book.comment]
        .join(" ")
        .toLocaleLowerCase("pt-BR");
      return matchesStatus && (!term || haystack.includes(term));
    });
    switch (sort) {
      case "nota":
        return [...result].sort((a, b) => b.rating - a.rating);
      case "titulo":
        return [...result].sort((a, b) =>
          a.title.localeCompare(b.title, "pt-BR"),
        );
      default:
        // Recentes: addedAt mais novo primeiro; sem data, vale a ordem do arquivo.
        return [...result].sort((a, b) =>
          (b.addedAt ?? "").localeCompare(a.addedAt ?? ""),
        );
    }
  }, [books, query, status, sort]);

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por status de leitura">
          {statusOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={status === option.value}
              onClick={() => setStatus(option.value)}
              className={`min-h-10 cursor-pointer rounded-full border px-4 py-2 font-geistMono text-xs transition-colors ${
                status === option.value
                  ? "border-torii bg-torii text-washi"
                  : "border-[#333]/70 text-textSecondary hover:border-[#555] hover:text-textPrimary"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="block sm:w-64">
            <span className="sr-only">Buscar na estante</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar título ou autor…"
              className="min-h-11 w-full rounded-md border border-[#333]/70 bg-surface px-4 py-2 font-geistMono text-sm text-textPrimary placeholder:text-muted"
            />
          </label>
          <label className="flex items-center gap-2 font-geistMono text-xs text-textSecondary">
            Ordenar
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as SortOrder)}
              className="min-h-11 cursor-pointer rounded-md border border-[#333]/70 bg-surface px-3 py-2 text-sm text-textPrimary"
            >
              <option value="recentes">Mais recentes</option>
              <option value="nota">Maior nota</option>
              <option value="titulo">Título</option>
            </select>
          </label>
        </div>
      </div>

      <p className="mt-6 font-geistMono text-xs text-textSecondary" aria-live="polite">
        {filtered.length} de {books.length}{" "}
        {books.length === 1 ? "livro" : "livros"}
      </p>

      {filtered.length === 0 ? (
        <p className="py-16 text-center font-body text-lg text-textSecondary">
          Nenhum livro encontrado para essa busca.
        </p>
      ) : (
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((book) => (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="h-full"
            >
              <BookCard book={book} />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
