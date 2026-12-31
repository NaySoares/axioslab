import Link from "next/link";
import { ItemNavbar } from "./ItemNavbar";

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-background/90 backdrop-blur-md">
      <nav
        aria-label="Navegação principal"
        className="mx-auto flex w-full max-w-400 items-center justify-between gap-4 px-4 py-4 sm:px-8 lg:px-16"
      >
        <Link
          href="/#inicio"
          className="font-display text-xl font-bold text-textPrimary no-underline"
        >
          E. Soares
        </Link>
        <div className="flex items-center gap-4 sm:gap-6">
          <ItemNavbar href="/#inicio">Início</ItemNavbar>
          <ItemNavbar href="/#projetos">Projetos</ItemNavbar>
          <ItemNavbar href="/blog/">Blog</ItemNavbar>
          <ItemNavbar href="mailto:elienay.soares07@gmail.com?subject=Contato%20pelo%20site">
            Contato
          </ItemNavbar>
        </div>
      </nav>
    </header>
  );
}
