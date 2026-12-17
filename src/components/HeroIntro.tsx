"use client";

import { motion } from "framer-motion";
import { MarkSubtitle } from "./MarkSubtitle";
import { LinkButton } from "./Button";

/**
 * Primeira seção: texto e círculos na mesma grade, centrados no mesmo eixo.
 * A entrada é uma sequência curta e sincronizada (0–0,4s de atraso),
 * com os círculos desenhando junto do nome.
 */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

function Circles() {
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none hidden shrink-0 items-center justify-center lg:flex"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
    >
      <svg
        width="440"
        height="440"
        viewBox="0 0 600 600"
        fill="none"
        className="h-[380px] w-[380px] xl:h-[440px] xl:w-[440px]"
      >
        <motion.circle
          cx="300" cy="300" r="298" stroke="#E8DFD3" strokeWidth="2" fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.9 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.15 }}
        />
        <motion.circle
          cx="300" cy="300" r="220" stroke="#7A756E" strokeWidth="1" fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 1.1, ease: "easeOut", delay: 0.3 }}
        />
        <motion.circle
          cx="300" cy="300" r="180" stroke="rgba(178,34,53,0.45)" strokeWidth="1" fill="none"
          animate={{ scale: [1, 1.35], opacity: [0.5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeOut", delay: 1.2 }}
          style={{ transformOrigin: "300px 300px" }}
        />
      </svg>
    </motion.div>
  );
}

export function HeroIntro() {
  return (
    <div className="grid w-full items-center gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
      <motion.div
        className="flex max-w-3xl flex-col gap-6 md:gap-8"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={fadeUp}>
          <MarkSubtitle>Axios Lab · caderno aberto</MarkSubtitle>
        </motion.div>
        <h1 className="flex flex-col gap-1">
          <motion.span
            variants={fadeUp}
            className="block font-display text-5xl font-light tracking-[-1px] text-textPrimary sm:text-6xl md:text-7xl"
          >
            Elienai
          </motion.span>
          <motion.span
            variants={fadeUp}
            className="block font-display text-6xl font-bold tracking-[3px] text-textPrimary sm:text-7xl md:text-[88px] md:tracking-[6px]"
          >
            SOARES
          </motion.span>
        </h1>
        <motion.p
          variants={fadeUp}
          className="max-w-130 font-body text-[16px] font-light leading-relaxed text-textSecondary md:text-[20px]"
        >
          Trabalho com software e uso este espaço para registrar o que
          aprendo no caminho — código, livros e os projetos que construo
          por conta própria.
        </motion.p>
        <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4">
          <LinkButton href="/blog/" text="Ir para o blog" ariaLabel="Ir para o blog" />
          <LinkButton
            href="mailto:elienay.soares07@gmail.com?subject=Contato%20pelo%20site"
            text="E-mail"
            icon="mail"
            ariaLabel="Enviar e-mail para Elienai Soares"
          />
          <a
            href="/docs/elienai_soares_cv.pdf"
            download
            className="font-geistMono text-sm text-textSecondary underline decoration-[#404040] underline-offset-4 transition-colors hover:text-textPrimary"
          >
            Currículo em PDF
          </a>
        </motion.div>
        <motion.p
          variants={fadeUp}
          className="font-geistMono text-xs uppercase tracking-[2px] text-textSecondary"
        >
          Belém, PA
        </motion.p>
      </motion.div>
      <Circles />
    </div>
  );
}
