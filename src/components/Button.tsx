const baseClass =
  "inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full border px-6 py-2.5 text-sm font-medium transition-colors duration-300";
const variantClass = {
  primary:
    "border-line bg-card text-textPrimary hover:border-accent",
  accent:
    "border-accent bg-accent text-white hover:border-accentInk",
};

function DownloadIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" x2="12" y1="15" y2="3" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

/** Botão que é um link de verdade (sem <button> dentro de <a>). */
export function LinkButton({
  href,
  text,
  icon,
  variant = "primary",
  download = false,
  ariaLabel,
}: {
  href: string;
  text: string;
  icon?: "download" | "mail";
  variant?: keyof typeof variantClass;
  download?: boolean;
  ariaLabel?: string;
}) {
  return (
    <a
      href={href}
      download={download || undefined}
      aria-label={ariaLabel}
      className={`${baseClass} ${variantClass[variant]}`}
    >
      {icon === "download" && <DownloadIcon />}
      {icon === "mail" && <MailIcon />}
      {text}
    </a>
  );
}
