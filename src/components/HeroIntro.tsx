"use client";

import { motion } from "framer-motion";
import { MarkSubtitle } from "./MarkSubtitle";
import { LinkButton } from "./Button";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: "easeOut" as const, delay },
});

export function HeroIntro() {
  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-24 hidden lg:block 2xl:right-24"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <svg width="520" height="520" viewBox="0 0 600 600" fill="none">
          <motion.circle
            cx="300" cy="300" r="298" stroke="#E8DFD3" strokeWidth="2" fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.9 }}
            transition={{ duration: 1.6, ease: "easeOut" }}
          />
          <motion.circle
            cx="300" cy="300" r="220" stroke="#7A756E" strokeWidth="1" fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.6 }}
            transition={{ duration: 1.4, ease: "easeOut", delay: 0.2 }}
          />
          <motion.circle
            cx="300" cy="300" r="180" stroke="rgba(178,34,53,0.45)" strokeWidth="1" fill="none"
            animate={{ scale: [1, 1.35], opacity: [0.5, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
            style={{ transformOrigin: "300px 300px" }}
          />
        </svg>
      </motion.div>

      <div className="relative flex max-w-3xl flex-col gap-6 md:gap-8">
        <motion.div {...fadeUp(0)}>
          <MarkSubtitle>Desenvolvedor Full Stack · Java + React</MarkSubtitle>
        </motion.div>
        <h1 className="flex flex-col gap-1">
          <motion.span
            {...fadeUp(0.1)}
            className="block font-display text-5xl font-light tracking-[-1px] text-textPrimary sm:text-6xl md:text-7xl"
          >
            Elienai
          </motion.span>
          <motion.span
            {...fadeUp(0.2)}
            className="block font-display text-6xl font-bold tracking-[3px] text-textPrimary sm:text-7xl md:text-[88px] md:tracking-[6px]"
          >
            SOARES
          </motion.span>
        </h1>
        <motion.p
          {...fadeUp(0.3)}
          className="max-w-130 font-body text-[16px] font-light leading-relaxed text-textSecondary md:text-[20px]"
        >
          Desenvolvo aplicações web e APIs REST robustas e escaláveis —
          de sistemas de saúde de alta criticidade a produtos próprios,
          combinando conhecimento técnico com atenção aos detalhes.
        </motion.p>
        <motion.div {...fadeUp(0.4)} className="flex flex-wrap gap-4">
          <LinkButton
            href="/docs/elienai_soares_cv.pdf"
            text="Baixar currículo"
            icon="download"
            download
            ariaLabel="Baixar currículo de Elienai Soares em PDF"
          />
          <LinkButton
            href="mailto:elienay.soares07@gmail.com?subject=Contato%20pelo%20site"
            text="Entrar em contato"
            icon="mail"
            variant="accent"
            ariaLabel="Entrar em contato por e-mail"
          />
        </motion.div>
        <motion.p
          {...fadeUp(0.5)}
          className="font-geistMono text-xs uppercase tracking-[2px] text-textSecondary"
        >
          Belém, PA · disponível para trabalho remoto
        </motion.p>
      </div>
    </>
  );
}
