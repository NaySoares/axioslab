import type { Metadata } from "next";
import Link from "next/link";
import { BackgroundGrid } from "@/src/components/BackgroundGrid";
import { Footer } from "@/src/components/Footer";
import { MarkSubtitle } from "@/src/components/MarkSubtitle";
import { BibliotecaList } from "@/src/components/Blog/EstanteList";
import { Reveal } from "@/src/components/Reveal";
import { bookLists } from "@/src/data";

export const metadata: Metadata = {
  title: "Biblioteca",
  description:
    "Biblioteca do Axios Lab: livros organizados em listas, com capa, autor e download.",
  openGraph: {
    title: "Biblioteca — Axios Lab",
    description: "Livros organizados em listas, com capa, autor e download.",
    url: "https://axioslab.com.br/blog/biblioteca/",
    images: [{ url: "/posts/post-01.jpg", alt: "Biblioteca do Axios Lab" }],
  },
};

export default function BibliotecaPage() {
  return (
    <BackgroundGrid>
      <main className="relative mx-auto w-full max-w-400 px-4 pb-16 pt-28 font-sans sm:px-8 md:pt-32 lg:px-16 2xl:px-24">
        <Reveal>
          <Link
            href="/blog/"
            className="font-geistMono text-sm text-textSecondary transition-colors hover:text-textPrimary"
          >
            ← Voltar para o blog
          </Link>
          <div className="mt-8">
            <MarkSubtitle>Biblioteca</MarkSubtitle>
            <h1 className="mt-4 font-display text-4xl font-bold text-textPrimary md:text-6xl">
              Biblioteca
            </h1>
            <p className="mt-4 max-w-2xl font-body text-[15px] font-light leading-relaxed text-textSecondary md:text-[17px]">
              Livros organizados em listas, como prateleiras: capa, autor e
              download.
            </p>
          </div>
        </Reveal>
        <div className="mt-10">
          <BibliotecaList lists={bookLists} />
        </div>
      </main>
      <Footer />
    </BackgroundGrid>
  );
}
