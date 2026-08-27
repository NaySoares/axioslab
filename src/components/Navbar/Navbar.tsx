import Link from "next/link";
import { ItemNavbar } from "./ItemNavbar";

export function Navbar() {
  return (
    <nav className="fixed w-full py-4 px-16 flex items-center justify-between z-50 backdrop-blur-md">
      <div className="text-xl text-textPrimary font-bold">
        <Link href="/#about" className="no-underline">
          E. Soares
        </Link>
      </div>
      <div className="space-x-4">
        <ItemNavbar href="/#about">Início</ItemNavbar>
        <ItemNavbar href="/blog">Blog</ItemNavbar>
        {/* <ItemNavbar href="#contact">Contato</ItemNavbar> */}
      </div>
    </nav>
  );
}