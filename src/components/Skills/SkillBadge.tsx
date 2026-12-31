interface ISkillBadge {
  skill: string;
  projects: number;
  onClick: () => void;
}

export function SkillBadge({ skill, projects, onClick }: ISkillBadge) {
  return (
    <button
      type="button"
      className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[14px] font-medium tracking-tight transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background border-line bg-transparent text-textPrimary hover:border-accent hover:bg-soft font-mono cursor-pointer"
      aria-label={`${skill}: ver onde usei (${projects} ${projects === 1 ? "item relacionado" : "itens relacionados"})`}
      onClick={onClick}
      tabIndex={0}>
        <span className="max-w-40 truncate">
          {skill}
        </span>
        <span className="flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-soft text-[11px] font-medium leading-none text-textSecondary font-mono tabular-nums">
          {projects}
        </span>
    </button>
  );
}