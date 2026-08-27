import Image from "next/image"
import { IEducationExperience, educationExperiences, courses, ICourse } from "../../data"
import { getYearByDate } from "@/src/utils/date";


const ItemEducation = ({ experience }: { experience: IEducationExperience }) => {
  return (
    <div
      id={experience.id}
      data-card="true"
      className="group relative flex gap-4 py-5 first:pt-0 last:pb-0 transition-colors rounded-r-md -ml-1 pl-1 hover:bg-[#262626]/20 scroll-mt-24"
    >
      <div className="relative z-10 flex shrink-0 flex-col items-center pt-0.5">
        <Image
          className="h-6 w-6 rounded object-contain opacity-80 transition-opacity group-hover:opacity-100"
          width={30}
          height={30}
          alt=""
          src={experience.imageUrl}
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <a href={experience.url} target="_blank" rel="noopener noreferrer">
            <h4 className="text-sm font-semibold text-textPrimary">
              {experience.course}
            </h4>
          </a>
        </div>
        <p className="mt-0.5 text-xs text-textSecondary">
          {experience.institution}
        </p>
        <p className="mt-1.5 text-[11px] text-textSecondary tabular-nums">
          {`${getYearByDate(experience.initialDate)} – ${getYearByDate(experience.endDate)}`}
            <span className="mx-1.5 text-textSecondary">
              ·
            </span>
            {getStyleForStatus(experience.status)}
        </p>
      </div>
    </div>
  )
}

const getStyleForStatus = (status: string) => {
  if (status === "Atual") {
    return (
      <span className="text-[10px] font-medium uppercase tracking-wider text-emerald-400">
        {status}
      </span>
    )
  }

  return <>{status}</>
}

const ExternalCurses = () => {
  return (
    <div className="mt-4 border-t border-[#404040]/40 pt-4">
      <div className="mb-2 flex items-center gap-1.5 text-base font-medium uppercase tracking-[0.15em] text-textSecondary">
        Cursos Complementares
      </div>
      <div className="space-y-0">
        {courses.sort((a, b) => b.endDate.getTime() - a.endDate.getTime()).map((course: ICourse) => (
          <a
            key={course.id}
            className="group flex items-center justify-between gap-2 border-b border-[#404040]/20 py-2.5 last:border-b-0 transition-colors hover:bg-[#262626]/30 -mx-1 px-1 rounded"
            href={course.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="min-w-0 flex-1 truncate text-[11px] font-medium leading-snug text-textSecondary group-hover:text-textPrimary">
              {course.title} {course.hours}h
            </span>
            <span className="shrink-0 text-[9px] text-textSecondary tabular-nums">
              {course.organization} • {getYearByDate(course.endDate)}
            </span>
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
              className="h-3 w-3 shrink-0 text-textSecondary"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        ))}
      </div>
    </div>
  )
}

export const EducationJourney = () => {
  return (
    <div className="flex flex-col gap-4 font-geistMono min-w-90">
      <h3 className="text-left text-base font-medium uppercase tracking-[0.2em] text-textSecondary lg:mb-4">
        Educação
      </h3>
      <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
        <div id="education" className="flex flex-col gap-6 lg:gap-8">
          <div>
            <div className="relative">
              <div className="absolute left-2.75 top-2 bottom-2 w-px bg-linear-to-b from-[#404040]/50 via-[#404040]/30 to-transparent" aria-hidden="true">
              </div>
              <div className="space-y-0">
                {educationExperiences.sort((a, b) => b.index - a.index).map((experience) => (
                  <ItemEducation key={experience.index} experience={experience} />
                ))}
                </div>
              </div>
            </div>
          </div>
          <ExternalCurses />
        </aside>
    </div>
  )
}