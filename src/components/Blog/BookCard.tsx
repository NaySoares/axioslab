import Image from "next/image";
import type { IBook } from "../../data";

/** Cores sóbrias da capa tipográfica, escolhidas pelo slug do livro. */
const coverPalettes = [
  { background: "#2b2118", foreground: "#e8dfd3", accent: "#b22235" },
  { background: "#1d2622", foreground: "#e3e8dd", accent: "#8fae94" },
  { background: "#23202e", foreground: "#e2dff0", accent: "#9a8fc7" },
  { background: "#2e1d1d", foreground: "#f0e2dd", accent: "#c78f7a" },
  { background: "#1c2733", foreground: "#dde7f0", accent: "#7a9cc7" },
  { background: "#2a2a1c", foreground: "#ece9d8", accent: "#b3a86b" },
];

function paletteFor(id: string) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  }
  return coverPalettes[hash % coverPalettes.length];
}

/** Capa desenhada para livro sem imagem: título e autor compostos. */
function TypographicCover({ book }: { book: IBook }) {
  const palette = paletteFor(book.id);
  return (
    <span
      aria-hidden="true"
      className="flex h-full w-full flex-col justify-between p-4"
      style={{ backgroundColor: palette.background, color: palette.foreground }}
    >
      <span
        className="block h-px w-8"
        style={{ backgroundColor: palette.accent }}
      />
      <span>
        <span className="block font-display text-xl font-bold leading-tight">
          {book.title}
        </span>
        {book.author && (
          <span className="mt-2 block font-geistMono text-[11px] uppercase tracking-[0.18em] opacity-75">
            {book.author}
          </span>
        )}
      </span>
      <span className="block font-geistMono text-[10px] uppercase tracking-[0.24em] opacity-50">
        Axios Lab
      </span>
    </span>
  );
}

export function BookCard({ book }: { book: IBook }) {
  const download = book.download;
  const downloadLabel = download
    ? [
        "Download",
        [download.format, download.size].filter(Boolean).join(" · "),
      ]
        .filter(Boolean)
        .join(" — ")
    : null;

  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-2/3 overflow-hidden rounded-lg border border-[#2a2a2a]/80 bg-surface shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_18px_40px_rgba(0,0,0,0.6)]">
        {book.cover ? (
          <Image
            fill
            sizes="(min-width: 1280px) 220px, (min-width: 640px) 30vw, 45vw"
            src={book.cover}
            alt={`Capa de ${book.title}`}
            className="object-cover"
          />
        ) : (
          <TypographicCover book={book} />
        )}
        {/* Lombada sutil, como livro de pé na prateleira. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[5px] bg-gradient-to-r from-black/50 to-transparent"
        />
      </div>
      <h3 className="mt-3 font-display text-lg font-bold leading-snug text-textPrimary">
        {book.title}
      </h3>
      {book.author && (
        <p className="mt-0.5 font-geistMono text-xs text-textSecondary">
          {book.author}
        </p>
      )}
      {download && downloadLabel && (
        <a
          href={download.href}
          {...(download.external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : { download: true })}
          aria-label={`Baixar ${book.title}${book.author ? `, de ${book.author}` : ""}${download.format ? ` (${download.format})` : ""}${download.external ? " — abre em nova aba" : ""}`}
          className="mt-3 inline-flex min-h-10 w-fit items-center gap-2 rounded-full border border-torii/70 px-4 py-2 font-geistMono text-xs font-medium text-textPrimary no-underline transition-colors hover:bg-torii hover:text-washi"
        >
          <span aria-hidden="true">↓</span>
          {downloadLabel}
        </a>
      )}
    </article>
  );
}
