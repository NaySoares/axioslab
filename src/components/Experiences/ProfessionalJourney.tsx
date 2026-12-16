"use client";

import Image from "next/image";
import { useState } from "react";
import {
  professionalExperiences,
  type IProfessionalExperience,
} from "../../data";
import { formatPeriod, getDuration, getYear } from "@/src/utils/date";

function CompanyMark({ experience }: { experience: IProfessionalExperience }) {
  if (experience.imageUrl) {
    return (
      <Image
        width={36}
        height={36}
        alt={`Logo de ${experience.company}`}
        className="h-9 w-9 shrink-0 rounded object-contain ring-1 ring-[#262626]"
        src={experience.imageUrl}
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-torii font-geistMono text-xs font-bold text-washi ring-1 ring-[#262626]"
    >
      {experience.company.slice(0, 2).toUpperCase()}
    </span>
  );
}

function ExperienceDetails({ experience }: { experience: IProfessionalExperience }) {
  const [showDetails, setShowDetails] = useState(false);
  if (!experience.details?.length) return null;
  const panelId = `detalhes-${experience.id}`;
  return (
    <>
      <button
        type="button"
        aria-expanded={showDetails}
        aria-controls={panelId}
        onClick={() => setShowDetails((prev) => !prev)}
        className="mt-3 flex cursor-pointer items-center gap-1 text-sm font-medium text-textSecondary underline decoration-textSecondary underline-offset-2 transition-colors hover:text-textPrimary"
      >
        {showDetails ? "Esconder detalhes" : "Mostrar detalhes"}
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`h-3.5 w-3.5 transition-transform duration-200 ${showDetails ? "rotate-90" : ""}`}>
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>
      <div
        id={panelId}
        className={`grid transition-all duration-300 ease-in-out ${showDetails ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="overflow-hidden">
          <ul className="mt-3 space-y-2 pl-1">
            {experience.details.map((detail) => (
              <li key={detail} className="flex gap-2 text-sm leading-[1.6] text-textPrimary">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-torii" aria-hidden="true" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

function ItemProfessional({ experience }: { experience: IProfessionalExperience }) {
  return (
    <article id={experience.id} className="scroll-mt-28">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <CompanyMark experience={experience} />
        <div className="min-w-0">
          <h4 className="text-base font-semibold text-textPrimary">
            {experience.position}
          </h4>
          <p className="text-sm text-textSecondary">
            {experience.urlIsPlaceholder ? (
              <>
                {experience.company} ·{" "}
                <a
                  href={experience.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-dotted underline-offset-2 hover:text-textPrimary"
                  aria-label="SalgaApp — link fictício, site em breve"
                >
                  SalgaApp (em breve)
                </a>
              </>
            ) : (
              <a
                href={experience.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-textPrimary"
              >
                {experience.company}
              </a>
            )}{" "}
            · {experience.localization}
          </p>
        </div>
        <span className="ml-auto shrink-0 rounded-md border border-[#404040]/50 bg-[#262626] px-2.5 py-1 font-geistMono text-xs tabular-nums text-textPrimary">
          {getYear(experience.initialDate)} –{" "}
          {experience.isCurrent ? "atual" : getYear(experience.endDate ?? "")}
        </span>
      </div>
      <p className="mt-2 font-geistMono text-xs tabular-nums text-textSecondary">
        {formatPeriod(experience.initialDate, experience.endDate)} ·{" "}
        {getDuration(experience.initialDate, experience.endDate)}
      </p>
      <p className="mt-3 text-[15px] leading-[1.7] text-textPrimary">
        {experience.description}
      </p>
      <ul className="mt-3 flex flex-wrap gap-2" aria-label="Tecnologias">
        {experience.technologies.map((technology) => (
          <li
            key={technology}
            className="rounded-md border border-[#404040]/50 bg-[#262626] px-2 py-1 text-[0.6875rem] font-medium text-textSecondary"
          >
            {technology}
          </li>
        ))}
      </ul>
      <ExperienceDetails experience={experience} />
    </article>
  );
}

export function ProfessionalJourney() {
  const ordered = [...professionalExperiences].sort((a, b) => b.index - a.index);
  return (
    <div className="min-w-0 font-geistMono">
      <h3 className="mb-6 text-base font-medium uppercase tracking-[0.2em] text-textSecondary">
        Carreira profissional
      </h3>
      <div className="space-y-12 border-l border-[#404040]/40 pl-5 sm:pl-7">
        {ordered.map((experience) => (
          <ItemProfessional key={experience.id} experience={experience} />
        ))}
      </div>
    </div>
  );
}
