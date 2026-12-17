"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import type { IPost } from "@/src/lib/posts";
import { formatFullDate } from "@/src/utils/date";

type PostSummary = Omit<IPost, "content">;

function PostCard({ post, featured = false }: { post: PostSummary; featured?: boolean }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="h-full"
    >
      <Link
        href={`/blog/${post.slug}/`}
        className={`group flex h-full overflow-hidden rounded-xl border border-[#2a2a2a]/80 bg-elevated/95 no-underline transition-colors hover:border-[#404040] ${
          featured ? "flex-col sm:flex-row" : "flex-col"
        }`}
        aria-label={`Ler: ${post.title}`}
      >
        <div
          className={`relative shrink-0 overflow-hidden bg-surface ${
            featured
              ? "aspect-[16/10] w-full sm:aspect-auto sm:min-h-56 sm:w-64 lg:w-72"
              : "aspect-[16/10] w-full"
          }`}
        >
          <Image
            fill
            sizes={featured ? "(max-width: 640px) 100vw, 288px" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
            src={post.cover}
            alt={`Capa do post: ${post.title}`}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
        <div className={`flex flex-1 flex-col font-geistMono ${featured ? "justify-center p-5 sm:p-7" : "p-5"}`}>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-torii">
            {post.subject}
          </p>
          <h3 className={`mt-2 font-display font-bold leading-snug text-textPrimary ${featured ? "text-2xl md:text-3xl" : "text-xl"}`}>
            {post.title}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-textSecondary">
            {post.description}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-textSecondary">
            <span>Eli Soares</span>
            <span aria-hidden="true">•</span>
            <time dateTime={post.date}>{formatFullDate(post.date)}</time>
            <span aria-hidden="true">•</span>
            <span>{post.readingMinutes} min de leitura</span>
          </div>
          {post.skills.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Assuntos do post">
              {post.skills.map((skill) => (
                <li key={skill} className="rounded-full border border-[#333]/70 px-3 py-1 text-[11px] text-textPrimary">
                  {skill}
                </li>
              ))}
            </ul>
          )}
        </div>
      </Link>
    </motion.article>
  );
}

export function BlogList({ posts }: { posts: PostSummary[] }) {
  const [query, setQuery] = useState("");
  const [subject, setSubject] = useState("Todos");

  const subjects = useMemo(
    () => ["Todos", ...Array.from(new Set(posts.map((post) => post.subject)))],
    [posts],
  );

  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase("pt-BR");
    return posts.filter((post) => {
      const matchesSubject = subject === "Todos" || post.subject === subject;
      const haystack = [post.title, post.description, post.subject, ...post.skills]
        .join(" ")
        .toLocaleLowerCase("pt-BR");
      return matchesSubject && (!term || haystack.includes(term));
    });
  }, [posts, query, subject]);

  const [featured, ...rest] = filtered;

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por assunto">
          {subjects.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={subject === item}
              onClick={() => setSubject(item)}
              className={`min-h-10 cursor-pointer rounded-full border px-4 py-2 font-geistMono text-xs transition-colors ${
                subject === item
                  ? "border-torii bg-torii text-washi"
                  : "border-[#333]/70 text-textSecondary hover:border-[#555] hover:text-textPrimary"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="block sm:w-72">
          <span className="sr-only">Buscar posts</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar posts…"
            className="min-h-11 w-full rounded-md border border-[#333]/70 bg-surface px-4 py-2 font-geistMono text-sm text-textPrimary placeholder:text-muted"
          />
        </label>
      </div>

      {filtered.length === 0 ? (
        <p className="py-16 text-center font-body text-lg text-textSecondary">
          Nenhum post encontrado para essa busca.
        </p>
      ) : (
        <>
          <div className="mt-8">
            <PostCard post={featured} featured />
          </div>
          {rest.length > 0 && (
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
