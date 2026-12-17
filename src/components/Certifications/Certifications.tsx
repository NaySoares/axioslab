import Image from "next/image";
import { certificates, type ICertificate } from "../../data";

function CertificateMark({ certificate }: { certificate: ICertificate }) {
  if (certificate.imageUrl) {
    return (
      <Image
        width={36}
        height={36}
        alt={`Logo de ${certificate.description}`}
        className="h-full w-full rounded-sm object-contain"
        src={certificate.imageUrl}
      />
    );
  }
  return (
    <span aria-hidden="true" className="font-geistMono text-xs font-bold text-textPrimary">
      {certificate.name.slice(0, 2).toUpperCase()}
    </span>
  );
}

export function Certifications() {
  if (certificates.length === 0) return null;
  return (
    <section
      aria-label="Certificações"
      className="h-fit w-full overflow-hidden rounded-xl border border-[#2a2a2a]/80 bg-elevated/95 font-geistMono lg:max-w-90"
    >
      <div className="border-b border-[#2a2a2a]/60 px-5 py-3.5">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-textSecondary">
          Certificações
        </h3>
      </div>
      <ul className="flex flex-col">
        {certificates.map((certificate) => {
          const content = (
            <>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#2a2a2a]/60 bg-[#1f1f1f]/80 p-1">
                <CertificateMark certificate={certificate} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-medium text-textPrimary">
                  {certificate.name}
                </span>
                <span className="block truncate text-[11px] text-textSecondary">
                  {certificate.description} · {certificate.year}
                </span>
              </span>
            </>
          );
          return (
            <li key={certificate.name} className="border-b border-[#262626]/40 last:border-b-0">
              {certificate.url ? (
                <a
                  href={certificate.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 px-5 py-3.5 transition-colors hover:bg-[#1a1a1a]/50"
                >
                  {content}
                </a>
              ) : (
                <span className="flex items-center gap-3.5 px-5 py-3.5">{content}</span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
