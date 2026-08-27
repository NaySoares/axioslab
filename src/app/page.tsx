"use client";

import { BackgroundGrid } from "../components/BackgroundGrid";
import { motion } from "framer-motion";
import { MarkSubtitle } from "../components/MarkSubtitle";
import Image from "next/image";
import { Skills } from "../components/Skills/Skills";
import { Certifications } from "../components/Certifications/Certifications";
import { EducationJourney } from "../components/Experiences/EducatationJourney";
import { ProfessionalJourney } from "../components/Experiences/ProfessionalJourney";
import { Footer } from "../components/Footer";
import { Button } from "../components/Button";
import { ContactCard } from "../components/ContactCard";
import { useState } from "react";

export default function Home() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const onSubmitForm = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsFormOpen(false);
    alert("Teste: Formulário enviado com sucesso!");
  };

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

  return (
    <>
      <BackgroundGrid>
        <main className="relative mx-auto max-w-400 flex min-h-screen justify-center font-sans flex-col gap-2 md:gap-8 p-4 md:p-16">
          <section
            id="about"
            className="relative flex-1 w-full min-h-[80vh] flex flex-col md:flex-row justify-start items-start gap-6 md:gap-20 md:p-12 text-left"
          >
            <motion.div
              className="absolute right-4 md:right-15 2xl:right-30 top-15 hidden md:block"
              initial="hidden"
              whileInView="show"
              viewport={{ once: false, amount: 0.4 }}
            >
              <svg width="600" height="600" viewBox="0 0 600 600" fill="none">
                <motion.circle
                  cx="300"
                  cy="300"
                  r="298"
                  stroke="#E8DFD3"
                  strokeWidth="2"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 0.9 }}
                  transition={{ duration: 2.5, ease: "easeOut" }}
                />

                <motion.circle
                  cx="300"
                  cy="300"
                  r="220"
                  stroke="#7A756E"
                  strokeWidth="1"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 0.6 }}
                  transition={{ duration: 2, ease: "easeOut", delay: 0.3 }}
                />

                <motion.circle
                  cx="300"
                  cy="300"
                  r="180"
                  stroke="rgba(255,255,255,0.25)"
                  strokeWidth="1"
                  fill="none"
                  animate={{
                    scale: [1, 1.6],
                    opacity: [0.5, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                />

                <motion.circle
                  cx="300"
                  cy="300"
                  r="180"
                  stroke="rgba(201,184,150,0.25)"
                  strokeWidth="1"
                  fill="none"
                  animate={{
                    scale: [1, 1.8],
                    opacity: [0.4, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeOut",
                    delay: 1.5,
                  }}
                />
              </svg>
            </motion.div>

            <motion.div
              className="relative pt-16 md:pt-0  md:top-35 flex flex-col gap-6 md:gap-8"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
            >
              <MarkSubtitle color="bg-torii">Fullstack Developer</MarkSubtitle>

              <h1 className="flex flex-col gap-1">
                <motion.span
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.8 }}
                  className="block font-display text-4xl sm:text-5xl md:text-7xl font-light tracking-[-1px] text-textPrimary"
                >
                  Elienai
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 1.0 }}
                  className="block font-display text-5xl sm:text-6xl md:text-[88px] font-bold tracking-[3px] md:tracking-[6px] text-textPrimary"
                >
                  SOARES
                </motion.span>
              </h1>
              <motion.p
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, ease: "easeOut", delay: 1.3 }}
                className="max-w-130 font-body text-[15px] md:text-[20px] font-light leading-normal text-textSecondary"
              >
                Eu desenvolvo aplicações web de alta performance e sistemas robustos e escaláveis, combinando conhecimento técnico com atenção aos detalhes.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, ease: "easeOut", delay: 1.6 }}
                className="flex flex-row gap-4"
              >
                {/* <Button text="Entre em contato" onClick={() => setIsFormOpen(true)} iconContact /> */}
                  <a
                    href="/docs/elienai_soares_cv.pdf"
                    download
                  >
                    <Button text="Baixar currículo" onClick={() => {}} iconDownload />
                  </a>
              </motion.div>
            </motion.div>
          </section>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 3 }}
          >
            <section className="flex flex-col lg:flex-row gap-12 lg:gap-20 px-6 md:px-10 lg:px-16 2xl:px-24 py-2 md:py-6">
              <div className="flex w-full lg:w-120 shrink-0 flex-col gap-6">
                <MarkSubtitle color="bg-torii">Sobre</MarkSubtitle>
                <div>
                  <h2 className="font-display text-3xl md:text-[40px] font-normal text-textPrimary">
                    Entre código e criatividade
                  </h2>
                </div>
                <div>
                  <p className="max-w-115 font-body text-[15px] md:text-[18px] font-light leading-normal text-textSecondary">
                    Iniciei minha jornada no desenvolvimento de software em 2020, explorando uma variedade de tecnologias e linguagens de programação. Desde então, tenho me dedicado a aprimorar minhas habilidades e a criar soluções inovadoras.
                    Essas habilidades me levaram a oportunidades incríveis em grandes empresas e setores, hoje aplico tudo que aprendi para ajudar a transformar suas ideias em realidade, entregando produtos de alta qualidade e impacto.
                  </p>
                </div>
              </div>

              <div className="flex flex-1 flex-row gap-4 opacity-100 transform-none">
                <div className="relative h-100 w-full overflow-hidden bg-elevated">
                  <Image
                    width={300}
                    height={300}
                    alt="Workspace — desk with laptop and coffee"
                    loading="lazy"
                    decoding="async"
                    data-nimg="fill"
                    className="object-cover object-center rounded-lg"
                    style={{ position: "absolute", height: "100%", width: "100%", left: 0, top: 0, right: 0, bottom: 0, color: "transparent" }}
                    sizes="100vw"
                    src="/dev/IMG_02.jpeg"
                    />
                </div>
                <div className="relative h-100 w-full overflow-hidden bg-elevated">
                  <Image
                    width={300}
                    height={300}
                    alt="Workspace — desk with laptop and coffee"
                    loading="lazy"
                    decoding="async"
                    data-nimg="fill"
                    className="object-cover object-center rounded-lg"
                    style={{ position: "absolute", height: "100%", width: "100%", left: 0, top: 0, right: 0, bottom: 0, color: "transparent" }}
                    sizes="100vw"
                    src="/dev/IMG_01.jpeg"
                    />
                </div>
              </div>
            </section>
          </motion.div>


          <motion.section
            className="flex flex-col lg:flex-row gap-12 lg:gap-20 px-6 md:px-10 lg:px-16 2xl:px-24 py-2 md:py-6"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
          >
            <motion.div
              className="flex flex-1 flex-col gap-10 transform-none px-10 md:px-2"
              variants={item}
            >
                <MarkSubtitle color="bg-torii">SKILLS</MarkSubtitle>
              <div className="flex w-full flex-1 shrink-0 gap-6 flex-row">
                <Skills />
                <Certifications />
              </div>
            </motion.div>
          </motion.section>

          <motion.section
            className="flex flex-col lg:flex-row gap-12 lg:gap-20 px-6 md:px-10 lg:px-16 2xl:px-24 py-2 md:py-6"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
          >
            <motion.div
              className="flex flex-1 flex-col gap-10 transform-none px-10 md:px-2"
              variants={item}
            >
              <MarkSubtitle color="bg-torii">Experiências</MarkSubtitle>
              <div className="flex w-full flex-1 shrink-0 flex-row gap-6">
                <ProfessionalJourney />
                <EducationJourney />
              </div>
            </motion.div>
          </motion.section>
        </main>

        <Footer />
        {isFormOpen && (
          <ContactCard
            onClose={() => setIsFormOpen(false)}
            onSubmit={(e) => {
              onSubmitForm(e);
            }}
          />
        )}
      </BackgroundGrid>
    </>
  );
}
