import Image from "next/image";
import {
  courses,
  educationExperiences,
  type IEducationExperience,
} from "../../data";
import { formatPeriod, getYear } from "@/src/utils/date";

function ItemEducation({ experience }: { experience: IEducationExperience }) {
  return (
    <article id={experience.id} className="flex gap-4 scroll-mt-28">
      <Image
        className="h-9 w-9 shrink-0 rounded object-contain"
        width={36}
        height={36}
        alt={`Logo de ${experience.institution}`}
        src={experience.imageUrl}
      />
      <div className="min-w-0">
        <h4 className="text-sm font-semibold text-textPrimary">
          <a
            href={experience.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            {experience.course}
          </a>
        </h4>
        <p className="mt-0.5 text-xs text-textSecondary">{experience.institution}</p>
        <p className="mt-1.5 font-geistMono text-[11px] tabular-nums text-textSecondary">
          {formatPeriod(experience.initialDate, experience.endDate)}
          {experience.status === "Atual" && (
            <>
              {" · "}
              <span className="font-medium uppercase tracking-wider text-emerald-400">
                em andamento
              </span>
              {" · conclusão prevista em "}
              {getYear(experience.endDate)}
            </>
          )}
        </p>
      </div>
    </article>
  );
}

function ComplementaryCourses() {
  const ordered = [...courses].sort((a, b) => b.endDate.localeCompare(a.endDate));
  return (
    <div className="mt-8 border-t border-[#404040]/40 pt-6">
      <h4 className="mb-3 text-sm font-medium uppercase tracking-[0.15em] text-textSecondary">
        Cursos complementares
      </h4>
      <ul>
        {ordered.map((course) => (
          <li key={course.id} className="border-b border-[#404040]/20 last:border-b-0">
            <a
              href={course.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded px-1 py-3 transition-colors hover:bg-[#262626]/30"
            >
              <span className="min-w-0 text-xs font-medium leading-snug text-textSecondary group-hover:text-textPrimary">
                {course.title} · {course.hours}h
              </span>
              <span className="shrink-0 font-geistMono text-[10px] tabular-nums text-textSecondary">
                {course.organization} • {getYear(course.endDate)}
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs leading-relaxed text-textSecondary">
        Inglês B1 — leitura técnica de documentação e comunicação escrita.
      </p>
    </div>
  );
}

export function EducationJourney() {
  const ordered = [...educationExperiences].sort((a, b) => b.index - a.index);
  return (
    <div className="min-w-0 font-geistMono">
      <h3 className="mb-6 text-base font-medium uppercase tracking-[0.2em] text-textSecondary">
        Educação
      </h3>
      <div className="space-y-6">
        {ordered.map((experience) => (
          <ItemEducation key={experience.id} experience={experience} />
        ))}
      </div>
      <ComplementaryCourses />
    </div>
  );
}
