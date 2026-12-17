import type { Metadata } from "next";
import { BackgroundGrid } from "@/src/components/BackgroundGrid";
import { Footer } from "@/src/components/Footer";
import { MarkSubtitle } from "@/src/components/MarkSubtitle";
import { EstanteCard } from "@/src/components/Blog/EstanteCard";
import { BlogList } from "@/src/components/Blog/BlogList";
import { Reveal } from "@/src/components/Reveal";
import { getAllPosts } from "@/src/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Estante de leituras e textos de Elienai Soares sobre desenvolvimento, banco de dados, DevOps e bastidores dos projetos.",
  openGraph: {
    title: "Blog — Axios Lab",
    description:
      "Estante de leituras e textos sobre desenvolvimento, banco de dados e DevOps.",
    url: "https://axioslab.com.br/blog/",
    images: [{ url: "/posts/post-01.jpg", alt: "Blog do Axios Lab" }],
  },
};

export default function BlogPage() {
  const posts = getAllPosts().map((post) => ({
    slug: post.slug,
    title: post.title,
    description: post.description,
    date: post.date,
    cover: post.cover,
    subject: post.subject,
    skills: post.skills,
    readingMinutes: post.readingMinutes,
  }));
  return (
    <BackgroundGrid>
      <main className="relative mx-auto w-full max-w-400 px-4 pb-16 pt-28 font-sans sm:px-8 md:pt-32 lg:px-16 2xl:px-24">
        <Reveal>
          <MarkSubtitle>Blog</MarkSubtitle>
          <h1 className="mt-4 font-display text-4xl font-bold text-textPrimary md:text-6xl">
            Leituras e textos
          </h1>
        </Reveal>

        <div className="mt-10">
          <EstanteCard />
        </div>

        <section aria-labelledby="posts-titulo" className="mt-16">
          <Reveal>
            <MarkSubtitle>Textos</MarkSubtitle>
            <h2
              id="posts-titulo"
              className="mt-4 font-display text-3xl font-normal text-textPrimary md:text-[40px]"
            >
              Posts
            </h2>
          </Reveal>
          <div className="mt-8">
            <BlogList posts={posts} />
          </div>
        </section>
      </main>
      <Footer />
    </BackgroundGrid>
  );
}
