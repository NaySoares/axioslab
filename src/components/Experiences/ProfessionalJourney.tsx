import Image from "next/image";
import { professionalExperiences, IProfessionalExperience } from "../../data";
import { useState } from "react";
import { getYearByDate, getDuration } from "@/src/utils/date";

const ItemProfissional = ({ experience }: { experience: IProfessionalExperience }) => {
  return (
    <article id={experience.id} className="grid grid-cols-[1.5rem_2.5rem_1fr] items-start gap-3 opacity-100 transform-none scroll-mt-24">
      <div className="min-h-6" aria-hidden="true"></div>
      <div data-year-cell="true" data-has-year="true" className="flex items-start justify-end min-h-6 pt-1">
        <span className="text-base font-medium tabular-nums tracking-tight text-[#737373]">
          {getYearByDate(experience.initialDate)}
        </span>
      </div>
      <div className="min-w-0 pl-1">
        <div className="space-y-1.5 mb-4">
          <div data-logo-row="true" className="flex flex-wrap items-center gap-2.5">
            <div className="flex min-w-0 shrink-0 items-center gap-2">
              <Image width={36} height={36} alt="" className="shrink-0 rounded object-contain ring-1 ring-[#262626] h-9 w-9" src={experience.imageUrl} />
              <a href={experience.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-base font-semibold text-textPrimary transition-colors hover:text-[#d4d4d4]">
                {experience.company}
              </a>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-textSecondary">
            <span className="flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin h-3 w-3 shrink-0">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
                {experience.localization}
            </span>
              <span className="text-textSecondary">
                ·
              </span>
              <span className="tabular-nums">
                {getDuration(experience.initialDate, experience.endDate)}
              </span>
            </div>
          </div>
          <div className="space-y-4">
            <div id={`experience-${experience.index}`} data-card="true" className="relative overflow-hidden rounded-xl px-4 py-3">
              <div className="flex flex-row items-center justify-between gap-3">
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user h-4 w-4 shrink-0 text-textSecondary" aria-hidden="true">
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                  <h3 className="min-w-0 truncate text-base font-semibold text-textPrimary">
                    {experience.position}
                  </h3>
                </div>
                <span data-slot="badge" className="inline-flex items-center justify-center rounded-md border whitespace-nowrap shrink-0 [&amp;&gt;svg]:size-3 gap-1 [&amp;&gt;svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden [a&amp;]:hover:bg-accent [a&amp;]:hover:text-accent-foreground w-fit border-[#404040]/50 bg-[#262626] px-2.5 py-1 text-xs font-medium tabular-nums text-textPrimary">
                  {getYearByDate(experience.initialDate)} – {experience.isCurrent ? "Atual" : getYearByDate(experience.endDate)}
                </span>
              </div>
              <p className="mt-2 text-[15px] leading-[1.7] text-textPrimary">
                {experience.description}
              </p>

            <div className="mt-2.5 flex flex-wrap gap-2">
              {experience.technologies.map((technology, index) => (
                <BagdeTechnology key={index} technology={technology} />
              ))}
            </div>
            {ExperienceDetails({ experience }) }
          </div>
        </div>
      </div>
    </article>
  )
}

const BagdeTechnology = ({ technology }: { technology: string }) => {
  return (
    <span className="inline-flex items-center rounded-md border border-[#404040]/50 bg-[#262626] px-2 py-1 text-[0.6875rem] font-medium text-textSecondary">
      {technology}
    </span>
  )
}

const DetailsExperience = ({ details }: { details: string[] }) => {
  return (
     <div className="mt-3 pl-4">
      <ul className="space-y-2">
        {details.map((detail, index) => (
          <li key={index} className="flex gap-2 text-sm leading-[1.6] text-textPrimary">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-textSecondary"></span>
          <span>
            {detail}
          </span>
        </li>
        ))}
      </ul>
    </div>
  )
}

function ExperienceDetails({ experience }: { experience: IProfessionalExperience }) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setShowDetails((prev) => !prev)}
        className="cursor-pointer mt-2.5 flex items-center gap-1 text-sm font-medium text-textSecondary underline decoration-textSecondary underline-offset-2 transition-colors hover:text-textPrimary hover:decoration-textPrimary"
      >
        {showDetails ? "Esconder detalhes" : "Mostrar detalhes"}

        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`h-3.5 w-3.5 transition-transform duration-200 ${
            showDetails ? "rotate-90" : ""
          }`}
        >
          <path d="m9 18 6-6-6-6"></path>
        </svg>
      </button>

      <div
        className={`grid transition-all duration-300 ease-in-out ${
          showDetails
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          {DetailsExperience({
            details: experience.details || [],
          })}
        </div>
      </div>
    </>
  );
}



export function ProfessionalJourney() {
  return (
    <div className="relative min-w-0 -ml-5 font-geistMono" style={{ overflowAnchor: "none"}}>
      <h3 className="text-left text-base font-medium uppercase tracking-[0.2em] text-textSecondary lg:mb-4">
        Carreira Profissional
      </h3>
      <svg
        className="absolute pointer-events-none overflow-visible"
        aria-hidden="true"
        style={{ top: "32px", left: "56px", width: "12px", height: "911px", transform: "translateX(-50%)" }}
      >
        <defs>
          <mask id="timeline-mask-lmvh410ht">
            <rect x="0" y="0" width="12" height="911" fill="white"></rect>
          </mask>
        </defs>
        <rect x="1" y="0" width="1" height="911" fill="#404040" fillOpacity="0.4"></rect>
        <line x1="1" y1="170" x2="8" y2="170" stroke="#525252" strokeOpacity="0.5" strokeWidth="1"></line>
      </svg>

      <div className="space-y-14" data-timeline-cards="true">
        {professionalExperiences.sort((a, b) => b.index - a.index).map((experience) => (
          <ItemProfissional key={experience.index} experience={experience} />
        ))}
      </div>
    </div>
  )
}