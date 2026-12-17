import Image from "next/image";
import { BackgroundGrid } from "../components/BackgroundGrid";
import { MarkSubtitle } from "../components/MarkSubtitle";
import { Skills } from "../components/Skills/Skills";
import { Certifications } from "../components/Certifications/Certifications";
import { EducationJourney } from "../components/Experiences/EducationJourney";
import { ProfessionalJourney } from "../components/Experiences/ProfessionalJourney";
import { Footer } from "../components/Footer";
import { Projects } from "../components/Projects/Projects";
import { Reveal } from "../components/Reveal";
import { HeroIntro } from "../components/HeroIntro";

const sectionClass =
  "mx-auto w-full max-w-400 px-4 py-12 sm:px-8 md:py-16 lg:px-16 2xl:px-24";

export default function Home() {
  return (
    <BackgroundGrid>
      <main className="relative flex min-h-screen flex-col font-sans">
        {/* Hero */}
        <section
          id="inicio"
          className="relative mx-auto flex w-full max-w-400 flex-col justify-center overflow-x-clip px-4 pb-12 pt-28 sm:px-8 md:pb-16 md:pt-32 lg:min-h-[88vh] lg:px-16 2xl:px-24"
        >
          <HeroIntro />
        </section>

        {/* Sobre */}
        <section id="sobre" className={`${sectionClass} scroll-mt-24`}>
          <Reveal>
            <div className="flex flex-col gap-10 lg:flex-row lg:gap-20">
              <div className="flex w-full shrink-0 flex-col gap-6 lg:w-120">
                <MarkSubtitle>Sobre</MarkSubtitle>
                <h2 className="font-display text-3xl font-normal text-textPrimary md:text-[40px]">
                  Entre código e criatividade
                </h2>
                <div className="space-y-4 font-body text-[15px] font-light leading-relaxed text-textSecondary md:text-[18px]">
                  <p>
                    Este site é o meu laboratório. Trabalho com software há
                    alguns anos, passei por infraestrutura e segurança numa
                    universidade federal e por sistemas de saúde que não
                    podem cair. As experiências e oportunidades me ajudaram
                    a moldar a forma como penso e produzo software.
                  </p>
                  <p>
                    Sinta-se a vontade, acompanhe meus projetos e leia os
                    posts no blog.
                  </p>
                </div>
              </div>
              <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="relative h-72 overflow-hidden rounded-lg bg-elevated sm:h-100">
                  <Image
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    alt="Foto de Elienai Soares trabalhando"
                    className="object-cover object-center"
                    src="/dev/IMG_02.jpeg"
                  />
                </div>
                <div className="relative h-72 overflow-hidden rounded-lg bg-elevated sm:h-100">
                  <Image
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    alt="Foto de Elienai Soares em seu ambiente de trabalho"
                    className="object-cover object-center"
                    src="/dev/IMG_01.jpeg"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Skills e certificações */}
        <section id="skills" className={`${sectionClass} scroll-mt-24`}>
          <Reveal>
            <MarkSubtitle>Skills</MarkSubtitle>
            <p className="mt-4 max-w-2xl font-body text-[15px] font-light text-textSecondary md:text-[17px]">
              Clique em uma skill para ver onde eu a usei — experiência,
              formação ou projeto.
            </p>
            <div className="mt-8 flex flex-col gap-8 lg:flex-row">
              <Skills />
              <Certifications />
            </div>
          </Reveal>
        </section>

        {/* Experiências e educação */}
        <section id="experiencias" className={`${sectionClass} scroll-mt-24`}>
          <Reveal>
            <MarkSubtitle>Trajetória</MarkSubtitle>
            <div className="mt-8 grid grid-cols-1 gap-14 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
              <ProfessionalJourney />
              <EducationJourney />
            </div>
          </Reveal>
        </section>

        {/* Projetos */}
        <section id="projetos" className={`${sectionClass} scroll-mt-24`}>
          <Reveal>
            <MarkSubtitle>Projetos</MarkSubtitle>
            <h2 className="mt-4 font-display text-3xl font-normal text-textPrimary md:text-[40px]">
              O que estou construindo
            </h2>
            <div className="mt-8">
              <Projects />
            </div>
          </Reveal>
        </section>

      </main>
      <Footer />
    </BackgroundGrid>
  );
}
