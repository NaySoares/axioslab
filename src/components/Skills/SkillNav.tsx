import { listCategories } from "../../data";

export function SkillNav({ categoryActive, setCategory }: { categoryActive: string, setCategory: (category: string) => void }) {

  const categories = Array.from(new Set(listCategories)).sort((a, b) => {
    if (a === "Tudo") return -1;
    if (b === "Tudo") return 1;
    return a.localeCompare(b);
  });

  return (
    <nav className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[#222]/70 pb-4">
      {categories.map((cat) => (
        <button
          key={cat}
          type="button"
          className={`cursor-pointer border-b-2 pb-0.5 text-[11px] font-medium uppercase tracking-widest transition-all duration-200 focus:outline-none ${categoryActive === cat ? 'border-textPrimary text-textPrimary' : 'border-transparent text-textSecondary'} font-geistMono`}
          aria-pressed={categoryActive === cat}
          onClick={() => setCategory(cat)}
        >
          {cat}
        </button>
      ))}
    </nav>
  )
}