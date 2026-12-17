interface ISkillBadge {
  skill: string;
  projects: number;
  onClick: () => void;
}

export function SkillBadge({ skill, projects, onClick }: ISkillBadge) {
  return (
    <button
      type="button"
      className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[14px] font-medium tracking-tight transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#404040] focus:ring-offset-2 focus:ring-offset-[#141414] border-[#333]/60 bg-transparent text-textPrimary hover:border-[#3a3a3a]/80 hover:bg-[#1f1f1f] font-geistMono cursor-pointer"
      aria-label={`${skill}: ver onde usei (${projects} ${projects === 1 ? "item relacionado" : "itens relacionados"})`}
      onClick={onClick}
      tabIndex={0}>
        <span className="max-w-40 truncate">
          {skill}
        </span>
        <span className="flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#2a2a2a] text-[11px] font-medium leading-none text-textSecondary font-geistMono tabular-nums">
          {projects}
        </span>
    </button>
  );
}