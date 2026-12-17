import type { Metadata } from "next";
import Link from "next/link";
import { BackgroundGrid } from "@/src/components/BackgroundGrid";
import { Footer } from "@/src/components/Footer";
import { MarkSubtitle } from "@/src/components/MarkSubtitle";
import { EstanteList } from "@/src/components/Blog/EstanteList";
import { Reveal } from "@/src/components/Reveal";
import { books, booksIntro } from "@/src/data";

export const metadata: Metadata = {
  title: "Estante",
  description:
    "Os livros que Elienai Soares leu ou está lendo, com nota, comentário e download.",
  openGraph: {
    title: "Estante — Axios Lab",
    description: "Livros lidos ou em leitura, com nota e comentário.",
    url: "https://axioslab.com.br/blog/estante/",
    images: [{ url: "/posts/post-01.jpg", alt: "Estante do Axios Lab" }],
  },
};

export default function EstantePage() {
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
            <MarkSubtitle>Estante</MarkSubtitle>
            <h1 className="mt-4 font-display text-4xl font-bold text-textPrimary md:text-6xl">
              O que estou lendo
            </h1>
            <p className="mt-4 max-w-2xl font-body text-[15px] font-light leading-relaxed text-textSecondary md:text-[17px]">
              {booksIntro}
            </p>
          </div>
        </Reveal>
        <div className="mt-10">
          <EstanteList books={books} />
        </div>
      </main>
      <Footer />
    </BackgroundGrid>
  );
}
