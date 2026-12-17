import Image from "next/image";
import type { IBook } from "../../data";

export function Stars({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  return (
    <span
      role="img"
      aria-label={`Nota ${rating.toLocaleString("pt-BR")} de 5`}
      className="font-geistMono text-sm tracking-[2px] text-torii"
    >
      {"★".repeat(full)}
      {half ? "⯨" : ""}
      <span className="text-[#404040]">
        {"★".repeat(5 - full - (half ? 1 : 0))}
      </span>
      <span className="ml-2 text-xs tabular-nums text-textSecondary">
        {rating.toLocaleString("pt-BR", { minimumFractionDigits: rating % 1 ? 1 : 0 })}/5
      </span>
    </span>
  );
}

export function BookCard({ book }: { book: IBook }) {
  return (
    <article className="flex h-full gap-4 rounded-xl border border-[#2a2a2a]/80 bg-elevated/95 p-4 font-geistMono transition-colors hover:border-[#404040] sm:gap-5 sm:p-5">
      <div className="relative aspect-[2/3] w-24 shrink-0 overflow-hidden rounded-md bg-surface sm:w-28">
        <Image
          fill
          sizes="112px"
          src={book.cover}
          alt={`Capa de ${book.title}`}
          className="object-cover"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md border border-[#404040]/50 bg-[#262626] px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-textSecondary">
            {book.status === "lendo" ? "Lendo agora" : "Lido"}
          </span>
        </div>
        <h3 className="mt-2 text-[15px] font-semibold leading-snug text-textPrimary">
          {book.title}
        </h3>
        <p className="mt-0.5 text-xs text-textSecondary">{book.author}</p>
        <div className="mt-2">
          <Stars rating={book.rating} />
        </div>
        <p className="mt-3 flex-1 text-[13px] leading-[1.65] text-textSecondary">
          {book.comment}
        </p>
        {book.downloadUrl ? (
          <a
            href={book.downloadUrl}
            download
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-textPrimary underline decoration-torii decoration-2 underline-offset-4 hover:text-washi"
            aria-label={`Baixar ${book.title}`}
          >
            Baixar o livro <span aria-hidden="true">↓</span>
          </a>
        ) : (
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted">
            Download em breve
          </span>
        )}
      </div>
    </article>
  );
}
