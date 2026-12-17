import { projectExperiences } from "../../data";
import { Reveal } from "../Reveal";

export function Projects() {
  const ordered = [...projectExperiences].sort((a, b) => a.index - b.index);
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {ordered.map((project, index) => (
        <Reveal key={project.id} delay={index * 0.08} className="h-full">
          <article
            id={project.id}
            className="flex h-full scroll-mt-28 flex-col rounded-xl border border-[#2a2a2a]/80 bg-elevated/95 p-5 font-geistMono transition-colors hover:border-[#404040]"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-base font-semibold text-textPrimary">
                {project.name}
              </h3>
              <span className="shrink-0 rounded-md border border-[#404040]/50 bg-[#262626] px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-textSecondary">
                {project.status}
              </span>
            </div>
            <p className="mt-3 flex-1 text-sm leading-[1.7] text-textSecondary">
              {project.description}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tecnologias do projeto">
              {project.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md border border-[#404040]/50 bg-[#262626] px-2 py-1 text-[0.6875rem] font-medium text-textSecondary"
                >
                  {skill}
                </li>
              ))}
            </ul>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={
                project.urlIsPlaceholder
                  ? `${project.name} — link fictício, site em breve`
                  : `Abrir ${project.name} (nova aba)`
              }
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-textPrimary underline decoration-torii decoration-2 underline-offset-4 hover:text-washi"
            >
              {project.urlIsPlaceholder ? "Site em breve (link fictício)" : "Ver projeto"}
              <span aria-hidden="true">↗</span>
            </a>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
