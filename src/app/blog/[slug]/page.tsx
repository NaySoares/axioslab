import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackgroundGrid } from "@/src/components/BackgroundGrid";
import { Footer } from "@/src/components/Footer";
import MarkdownReader from "@/src/components/Reader/MarkdownReader";
import { getAllPosts, getPostBySlug, standalonePostSlugs } from "@/src/lib/posts";
import { formatFullDate } from "@/src/utils/date";

export const dynamicParams = false;

export function generateStaticParams() {
  // Posts-exceção (standalonePostSlugs) são HTML literal em public/blog/<slug>/;
  // a rota dinâmica não gera página para eles.
  const params = getAllPosts()
    .filter((post) => !standalonePostSlugs.has(post.slug))
    .map((post) => ({ slug: post.slug }));

  // Com output: "export", o Next exige ao menos um parâmetro: lista vazia
  // (todos os posts standalone, como agora) falha o build com
  // 'Page "/blog/[slug]" is missing "generateStaticParams()"'. O placeholder
  // abaixo só existe para satisfazer o export nesse caso; ele não é um post,
  // então a página responde notFound() e nada entra na listagem. Assim que
  // houver um post comum, o placeholder sai sozinho.
  return params.length > 0 ? params : [{ slug: "__placeholder__" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post não encontrado" };
  const url = `https://axioslab.com.br/blog/${post.slug}/`;
  return {
    title: post.title,
    description: post.description,
    keywords: post.skills,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url,
      publishedTime: post.date,
      authors: ["Elienai Soares"],
      images: [{ url: post.cover, alt: `Capa do post: ${post.title}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [post.cover],
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const others = getAllPosts().filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <BackgroundGrid>
      <main className="relative mx-auto w-full max-w-4xl px-4 pb-16 pt-28 font-sans sm:px-8 md:pt-32">
        <Link
          href="/blog/"
          className="font-geistMono text-sm text-textSecondary transition-colors hover:text-textPrimary"
        >
          ← Voltar para o blog
        </Link>

        <article className="mt-8">
          <p className="font-geistMono text-[11px] font-semibold uppercase tracking-[0.18em] text-torii">
            {post.subject}
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-textPrimary md:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 font-body text-lg font-light leading-relaxed text-textSecondary">
            {post.description}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 font-geistMono text-xs text-textSecondary">
            <span>Eli Soares</span>
            <span aria-hidden="true">•</span>
            <time dateTime={post.date}>{formatFullDate(post.date)}</time>
            <span aria-hidden="true">•</span>
            <span>{post.readingMinutes} min de leitura</span>
          </div>

          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-xl bg-surface">
            <Image
              fill
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              src={post.cover}
              alt={`Capa do post: ${post.title}`}
              className="object-cover"
            />
          </div>

          <div className="mt-4">
            <MarkdownReader content={post.content} />
          </div>

          {post.skills.length > 0 && (
            <ul className="mt-10 flex flex-wrap gap-2" aria-label="Assuntos do post">
              {post.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-[#333]/70 px-3 py-1 font-geistMono text-[11px] text-textPrimary"
                >
                  {skill}
                </li>
              ))}
            </ul>
          )}
        </article>

        {others.length > 0 && (
          <section aria-labelledby="outros-posts" className="mt-16 border-t border-[#2a2a2a] pt-10">
            <h2 id="outros-posts" className="font-display text-2xl font-bold text-textPrimary">
              Continue lendo
            </h2>
            <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {others.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/blog/${item.slug}/`}
                    className="group block overflow-hidden rounded-xl border border-[#2a2a2a]/80 bg-elevated/95 no-underline transition-colors hover:border-[#404040]"
                  >
                    <span className="relative block aspect-[16/10] w-full overflow-hidden bg-surface">
                      <Image
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        src={item.cover}
                        alt={`Capa do post: ${item.title}`}
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </span>
                    <span className="block p-4">
                      <span className="block font-geistMono text-[10px] font-semibold uppercase tracking-[0.18em] text-torii">
                        {item.subject}
                      </span>
                      <span className="mt-1 block font-display text-lg font-bold leading-snug text-textPrimary">
                        {item.title}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <Footer />
    </BackgroundGrid>
  );
}
