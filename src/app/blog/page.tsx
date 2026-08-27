'use client'

import { BackgroundGrid } from "@/src/components/BackgroundGrid";
import Image from "next/image";
import { motion } from "framer-motion";

import { IPost, posts } from "@/src/data";
import { getMouthAndYearByDate } from "@/src/utils/date";

const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        duration: 0.8,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

export default function Blog() {
  return (
    <BackgroundGrid>
      <motion.main
        className="relative mx-auto max-w-400 flex min-h-screen justify-center font-sans flex-col gap-2 md:gap-8 p-4 md:p-16"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
      >
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
          {!posts || posts.length === 0 ? (
            <section className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center mb-8">
              <h1 className="text-4xl font-bold text-textPrimary mb-2">Blog</h1>
              <p className="text-textSecondary">Nenhum post encontrado.</p>
            </section>
          ) : (
            <>
              <section className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center mb-8">
                <MainPost />
              </section>
              <GridPosts />
            </>
          )}
        </div>
      </motion.main>
    </BackgroundGrid>
  )
}

const GridPosts = () => {
  const otherPosts = posts.slice(1);

  // gambiarra pra não ter que arrumar o css da imagem no post principal.
  if (!otherPosts || otherPosts.length === 0) {
    return (
      <section className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center mb-8">
        <p className="text-textSecondary">.</p>
      </section>
    )
  }

  return (
    <div className="grid grid-cols-3 gap-4">
      {otherPosts.map((post) => (
        <ItemPost key={post.id} post={post} />
      ))}
    </div>
  )
}

const ItemPost = ({ post }: { post: IPost }) => {
  return (
    <motion.a
      variants={item}
      href={`/blog/${post.slug}`} className="no-underline w-full"
    >
      <div className="bg-[#161616]/95 cursor-pointer p-4 rounded-lg shadow-md max-w-[320px]">
        <div>
          <Image
            className="rounded-lg mb-4"
            src={post.urlImage}
            alt={post.title}
            width={300}
            height={200}
          />
        </div>
        <div>
          <p className="text-xs font-semibold font-geistMono uppercase text-torii">{post.subject}</p>
          <h2 className="text-xl text-textPrimary text-wrap font-bold mb-2">{post.title}</h2>
          <p className="text-textSecondary text-wrap">{post.description}</p>
        </div>
      </div>
    </motion.a>
  )
}

const MainPost = () => {
  const mainPost = posts[0];

  return (
    <motion.a
      variants={item}
      href={`/blog/${mainPost.slug}`} className="w-full no-underline"
    >
      <div className="relative cursor-pointer rounded-lg flex flex-1 w-full flex-col">
        <div className="relative overflow-hidden bg-elevated h-160 w-auto">
          <Image
            width={500}
            height={500}
            src={mainPost.urlImage}
            alt={mainPost.title}
            loading="lazy"
            decoding="async"
            data-nimg="fill"
            className="object-cover object-center rounded-lg"
            style={{ position: "absolute", height: "100%", width: "100%", left: 0, top: 0, right: 0, bottom: 0, color: "transparent" }}
            sizes="100vw"
          />
        </div>

        <div className="flex flex-col h-48 bg-black/50 backdrop-blur-md absolute bottom-0 left-0 right-0 justify-center items-start min-h-32 px-4 py-4">
          <h2 className="text-4xl font-bold text-textPrimary mb-2">{mainPost.title}</h2>
          <p className="text-textPrimary">{mainPost.description}</p>
          <div className="flex flex-row gap-3 mt-8 items-center justify-between w-full">
            <div className="flex flex-row gap-2 items-center justify-start">
              <div className="flex flex-row gap-2 items-center justify-start">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-4 h-4 text-textSecondary"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                  />
                </svg>
                <p className="text-textSecondary font-bold">Eli Soares</p>
              </div>

              <span className="text-textSecondary">•</span>

              <div className="flex flex-row gap-2 items-center justify-start">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-textSecondary">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-textSecondary font-bold">{getMouthAndYearByDate(mainPost.date)}</p>
              </div>
            </div>

            <div className="flex flex-row gap-2 items-center justify-start">
              {mainPost.skills.map((skill) => (
                <Skills key={skill} skill={skill} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.a>
  )
}

const Skills = ({ skill }: { skill: string }) => {
  return (
    <div
      className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[14px] font-medium tracking-tight transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#404040] focus:ring-offset-2 focus:ring-offset-[#141414] border-[#333]/60 bg-transparent text-textPrimary hover:border-[#3a3a3a]/80 hover:bg-[#1f1f1f] font-geistMono"
    >
      <span className="max-w-40 truncate">
        {skill}
      </span>
    </div>
  )
}