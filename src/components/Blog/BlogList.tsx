"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import type { IBlogItem } from "@/src/data/blog";
import { formatFullDate } from "@/src/utils/date";

function BlogCard({ post, fixed = false }: { post: IBlogItem; fixed?: boolean }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="h-full"
    >
      <Link
        href={post.href}
        className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#2a2a2a]/80 bg-elevated/95 no-underline transition-colors hover:border-[#404040] sm:flex-row"
        aria-label={`Abrir: ${post.title}`}
      >
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-surface sm:aspect-auto sm:min-h-56 sm:w-64 lg:w-72">
          <Image
            fill
            sizes="(max-width: 640px) 100vw, 288px"
            src={post.cover}
            alt={`Capa de: ${post.title}`}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
        <div className="flex flex-1 flex-col justify-center p-5 font-geistMono sm:p-7">
          <p className="flex flex-wrap items-center gap-3">
            {post.tags.length > 0 && (
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-torii">
                {post.tags.join(" · ")}
              </span>
            )}
            {fixed && (
              <span className="rounded-md border border-[#404040]/50 bg-[#262626] px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-textSecondary">
                Fixo
              </span>
            )}
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold leading-snug text-textPrimary md:text-3xl">
            {post.title}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-textSecondary">
            {post.description}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-textSecondary">
            <span>Eli Soares</span>
            <span aria-hidden="true">•</span>
            <time dateTime={post.date}>{formatFullDate(post.date)}</time>
            {post.readingMinutes && (
              <>
                <span aria-hidden="true">•</span>
                <span>{post.readingMinutes} min de leitura</span>
              </>
            )}
          </div>
          {post.skills && post.skills.length > 0 && (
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

export function BlogList({ posts }: { posts: IBlogItem[] }) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("Todos");

  const tags = ["Todos", "Tecnologia", "Indústria", "Brasil", "Curiosidades", "Pensamentos"];

  const featured = posts.find((post) => post.featured);
  const regularPosts = useMemo(() => posts.filter((post) => !post.featured), [posts]);
  // Post fixo só na visão limpa (sem busca nem filtro). Com busca/filtro
  // ativo, ele sai do topo e só aparece se combinar, como card comum
  // nos resultados — assim nunca aparece duas vezes nem some de vez
  // para quem busca "biblioteca" (pelo título/descrição; ela não tem
  // tag, então nenhum filtro de tag a encontra).
  const isFiltering = tag !== "Todos" || query.trim() !== "";

  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase("pt-BR");
    const pool = isFiltering ? posts : regularPosts;
    return pool.filter((post) => {
      const matchesTag = tag === "Todos" || post.tags.includes(tag);
      const haystack = [post.title, post.description, ...post.tags, ...(post.skills ?? [])]
        .join(" ")
        .toLocaleLowerCase("pt-BR");
      return matchesTag && (!term || haystack.includes(term));
    });
  }, [posts, regularPosts, isFiltering, query, tag]);


  return (
    <div>
      {featured && !isFiltering && (
        <div className="mb-10">
          <BlogCard post={featured} fixed />
        </div>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por tag">
          {tags.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={tag === item}
              onClick={() => setTag(item)}
              className={`min-h-10 cursor-pointer rounded-full border px-4 py-2 font-geistMono text-xs transition-colors ${
                tag === item
                  ? "border-torii bg-torii text-washi"
                  : "border-[#333]/70 text-textSecondary hover:border-[#555] hover:text-textPrimary"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="block sm:w-72">
          <span className="sr-only">Buscar no blog</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar no blog…"
            className="min-h-11 w-full rounded-md border border-[#333]/70 bg-surface px-4 py-2 font-geistMono text-sm text-textPrimary placeholder:text-muted"
          />
        </label>
      </div>

      {filtered.length === 0 ? (
        <p className="py-16 text-center font-body text-lg text-textSecondary">
          Nada encontrado para essa busca.
        </p>
      ) : (
        <div className="mt-8 flex flex-col gap-6">
          {filtered.map((post) => (
            <BlogCard key={post.href} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
