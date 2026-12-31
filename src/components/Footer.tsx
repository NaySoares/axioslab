import Link from "next/link";

const links = [
  { label: "GitHub", href: "https://github.com/NaySoares", external: true },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/elienai-soares/",
    external: true,
  },
  {
    label: "E-mail",
    href: "mailto:elienay.soares07@gmail.com?subject=Contato%20pelo%20site",
    external: false,
  },
  { label: "Blog", href: "/blog/", external: false },
];

export function Footer() {
  return (
    <footer className="flex flex-col gap-8 px-4 py-10 sm:px-8 md:gap-12 md:py-12 lg:px-16 2xl:px-24">
      <div className="h-px w-full bg-borderInk" aria-hidden="true" />
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <span className="font-body text-sm font-light tracking-[3px] text-textPrimary">
            Elienai Soares
          </span>
          <p className="font-body text-xs font-light text-stone">
            Axios Lab — caderno aberto · Belém, PA
          </p>
        </div>
        <nav aria-label="Links do rodapé" className="flex flex-wrap items-center gap-5 md:gap-8">
          {links.map((link) =>
            link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <span className="text-[8px] text-accentInk" aria-hidden="true">◆</span>
                <span className="font-body text-xs font-light text-stone transition-colors hover:text-accentInk">
                  {link.label}
                </span>
              </a>
            ) : (
              <Link key={link.label} href={link.href} className="flex items-center gap-2">
                <span className="text-[8px] text-accentInk" aria-hidden="true">◆</span>
                <span className="font-body text-xs font-light text-stone transition-colors hover:text-accentInk">
                  {link.label}
                </span>
              </Link>
            ),
          )}
        </nav>
        <span className="font-body text-xs font-light text-muted">
          © {new Date().getFullYear()} — Todos os direitos reservados.
        </span>
      </div>
    </footer>
  );
}
