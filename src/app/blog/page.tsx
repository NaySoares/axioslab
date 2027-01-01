import type { Metadata } from "next";
import { BackgroundGrid } from "@/src/components/BackgroundGrid";
import { Footer } from "@/src/components/Footer";
import { MarkSubtitle } from "@/src/components/MarkSubtitle";
import { BlogList } from "@/src/components/Blog/BlogList";
import { Reveal } from "@/src/components/Reveal";
import { blogItems } from "@/src/data/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Biblioteca e textos de Elienai Soares sobre tecnologia, curiosidades e pensamentos.",
  openGraph: {
    title: "Blog — Axios Lab",
    description:
      "Biblioteca e textos sobre tecnologia, curiosidades e pensamentos.",
    url: "https://axioslab.com.br/blog/",
    images: [{ url: "/posts/post-01.jpg", alt: "Blog do Axios Lab" }],
  },
};

export default function BlogPage() {
  return (
    <BackgroundGrid>
      <main className="relative mx-auto w-full max-w-400 px-4 pb-16 pt-28 font-sans sm:px-8 md:pt-32 lg:px-16 2xl:px-24">
        <Reveal>
          <MarkSubtitle>Blog</MarkSubtitle>
          <h1 className="mt-4 font-display text-4xl font-bold text-textPrimary md:text-6xl">
            Leituras e textos
          </h1>
        </Reveal>

        <section aria-labelledby="itens-titulo" className="mt-10">
          <h2 id="itens-titulo" className="sr-only">
            Itens do blog
          </h2>
          <BlogList posts={blogItems} />
        </section>
      </main>
      <Footer />
    </BackgroundGrid>
  );
}
