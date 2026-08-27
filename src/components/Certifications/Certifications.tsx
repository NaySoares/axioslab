import Image from "next/image";
import { ICertificate, certificates } from "../../data";

export function Certifications() {
  if (certificates.length === 0) {
    return
  }

  return (
    <div className="font-geistMono overflow-hidden rounded-xl border max-w-90 min-w-90 border-[#2a2a2a]/80 bg-[#161616]/95 h-fit">
      <div className="border-b border-[#2a2a2a]/60 px-5 py-3.5">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-textSecondary">
          Certificações
        </h3>
      </div>
      <div className="flex flex-col">
        {certificates.map((certification: ICertificate) => (
          <a
            key={certification.name}
            href={certification.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3.5 border-b border-[#262626]/40 px-5 py-3.5 text-left transition-colors last:border-b-0 focus:outline-none focus:ring-2 focus:ring-[#404040] focus:ring-inset hover:bg-[#1a1a1a]/50"
          >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#2a2a2a]/60 bg-[#1f1f1f]/80 p-1">
            <Image
              width={36}
              height={36}
              alt="Logo certification"
              className="h-full w-full object-fit object-center opacity-90 rounded-sm"
              src={certification.imageUrl}
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13px] font-medium text-textPrimary transition-colors group-hover:text-textSecondary">
              {certification.name}
            </div>
            <div className="truncate text-[11px] text-textSecondary">
              {certification.description}
            </div>
          </div>
          <span className="shrink-0 text-textSecondary transition-colors group-hover:text-textPrimary" aria-hidden="true">
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
            </svg>
          </span>
        </a>
        ))}
      </div>
    </div>
  )
}