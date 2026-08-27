import { findSkillUsage, focusElement } from "@/src/utils/skill";
import { ISkill } from "../../data/";
import { motion } from "framer-motion";
import { getYearByDate } from "@/src/utils/date";

const CardItem = ({ skill, onClose }: { skill: ISkill, onClose: () => void }) => {
  const { professional, education, projects } = findSkillUsage(skill.id);

  const handleItemClick = (id: string) => {
    onClose();
    focusElement(id);
  }

  const RenderProfessionalItems = () => {
    if (professional.length === 0) {
      return
    }

    return (
      <div>
        {<RenderTitleItem title="Experiência Profissional" type="professional" />}

        {professional.map((item) => (
          <div className="space-y-0" key={item!.id}>
            <button
              type="button"
              className="cursor-pointer group flex w-full items-center gap-2.5 py-2.5 text-left transition-colors hover:text-textPrimary focus:outline-none first:pt-0" aria-label={`Go to ${item.position} at ${item.company}`}
              onClick={() => handleItemClick(item.id)}
            >
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13px] font-medium leading-snug text-textPrimary">
                  {item.position}
                </div>
                <div className="mt-0.5 truncate text-[11px] leading-snug text-textSecondary">
                  {item.company} · {getYearByDate(item.initialDate)} – {getYearByDate(item.endDate)}
                </div>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5 shrink-0 text-[#404040] group-hover:text-[#6b6b6b]">
                <path d="m9 18 6-6-6-6"></path>
              </svg>
            </button>
          </div>
        ))}
      </div>
    )
  }

  const RenderEducationItems = () => {
    if (education.length === 0) {
      return
    }

    return (
      <div>
        {<RenderTitleItem title="Educação" type="education" />}

        {education.map((item) => (
          <div className="space-y-0" key={item!.id}>
            <button
              type="button"
              className="cursor-pointer group flex w-full items-center gap-2.5 py-2.5 text-left transition-colors hover:text-textPrimary focus:outline-none first:pt-0"
              aria-label={`Go to ${item.course} at ${item.institution}`}
              onClick={() => handleItemClick(item.id)}
            >
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13px] font-medium leading-snug text-textPrimary">
                  {item.course}
                </div>
                <div className="mt-0.5 truncate text-[11px] leading-snug text-textSecondary">
                  {item.institution} · {getYearByDate(item.initialDate)} – {getYearByDate(item.endDate)}
                </div>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5 shrink-0 text-[#404040] group-hover:text-[#6b6b6b]">
                <path d="m9 18 6-6-6-6"></path>
              </svg>
            </button>
          </div>
        ))}
      </div>
    )
  }

  const RenderProjectItems = () => {
    if (projects.length === 0) {
      return
    }

    return (
      <div>
        {<RenderTitleItem title="Projetos" type="projects" />}

        {projects.map((item) => (
          <div className="space-y-0" key={item!.id}>
            <button
              type="button"
              className="cursor-pointer group flex w-full items-center gap-2.5 py-2.5 text-left transition-colors hover:text-textPrimary focus:outline-none first:pt-0"
              aria-label={`Go to ${item.name}`}
              onClick={() => handleItemClick(item.id)}
            >
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13px] font-medium leading-snug text-textPrimary">
                  {item.name}
                </div>
                <div className="mt-0.5 truncate text-[11px] leading-snug text-textSecondary">
                  {item.descriptionModal}
                </div>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5 shrink-0 text-[#404040] group-hover:text-[#6b6b6b]">
                <path d="m9 18 6-6-6-6"></path>
              </svg>
            </button>
          </div>
        ))}
      </div>
    )
  }

  const RenderTitleItem = ({ title, type }: { title: string; type: string }) => {
    const icon = type === "professional" ? (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-briefcase h-3 w-3">
        <rect width="20" height="14" x="2" y="7" rx="2" ry="2"></rect>
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
      </svg>
    ) : type === "education" ? (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-graduation-cap h-3 w-3">
        <path d="M22 9.5v6a2.5 2.5 0 0 1-5 0v-6"></path>
        <path d="M12 3L1 9l11 6 9-4.91V17a2.5 2.5 0 0 0 5 0v-6.09L12 3z"></path>
      </svg>
    ) : (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-folder h-3 w-3">
        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
      </svg>
    );
    return (
      <h3 className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-textSecondary">
        {icon}
        {title}
      </h3>
    )
  }

  return (
    <div className="max-h-[45vh] overflow-y-auto px-4 py-3">
      <div className="mb-4">
        {RenderProfessionalItems()}
        {RenderEducationItems()}
        {RenderProjectItems()}
      </div>
    </div>
  )
}

export function SkillCard({ skill, onClose }: { skill: ISkill; onClose: () => void; }) {
  return (
     <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0}}
      transition={{ duration: 0.1, ease: "linear" }}
      role="dialog"
      className="fixed z-50 grid gap-4 duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:max-w-lg left-6 bottom-6 right-auto top-auto w-full max-w-75 translate-x-0 translate-y-0 rounded-lg border border-[#333]/25 bg-[#141414] p-0 shadow-none ring-1 ring-[#333]/20 sm:left-8 sm:bottom-8 font-geistMono"
      tabIndex={-1}>
        <div className="border-b border-[#262626]/40 px-4 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <h2 id="radix-_r_l_" data-slot="dialog-title" className="text-sm font-medium leading-tight text-[#f5f5f0]">
              {skill.skill}
            </h2>
            <div className="flex flex-wrap gap-1">
              {skill.category.map((category, index) => {
                if (category === "Tudo") return null;

                return (
                  <span key={index} className="rounded border border-[#333]/40 px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-wider text-[#6b6b6b]">
                    {category}
                  </span>
                )})}
            </div>
          </div>
        </div>

        <CardItem skill={skill} onClose={onClose} />

        <button
          type="button"
          data-slot="dialog-close"
          className="rounded-xs cursor-pointer focus:outline-hidden absolute right-4 top-4 opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground [&amp;_svg:not([className*='size-'])]:size-4 [&amp;_svg]:pointer-events-none [&amp;_svg]:shrink-0 cursor-poiter" onClick={onClose}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18"></path>
            <path d="m6 6 12 12"></path>
          </svg>
          <span className="sr-only">
            Fechar
          </span>
        </button>
    </motion.div>
  );
}