import type { Metadata } from "next";
import Link from "next/link";

/**
 * A antiga Estante virou a Biblioteca (/blog/biblioteca/).
 * Esta rota fica só como redirecionamento estático, para links
 * antigos continuarem funcionando.
 */
export const metadata: Metadata = {
  title: "Biblioteca",
  robots: { index: false, follow: true },
};

export default function EstanteRedirectPage() {
  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-2xl flex-col items-start justify-center px-4 pb-16 pt-28 font-sans sm:px-8">
      {/* Redirecionamento estático (o export não tem servidor para 301). */}
      <meta httpEquiv="refresh" content="0; url=/blog/biblioteca/" />
      <h1 className="font-display text-3xl font-bold text-textPrimary md:text-4xl">
        A Estante virou Biblioteca
      </h1>
      <p className="mt-4 font-body text-[15px] font-light leading-relaxed text-textSecondary md:text-[17px]">
        Os livros agora ficam organizados em listas, em{" "}
        <Link
          href="/blog/biblioteca/"
          className="text-textPrimary underline decoration-torii decoration-2 underline-offset-4"
        >
          /blog/biblioteca/
        </Link>
        . Se o redirecionamento automático não acontecer, é só clicar.
      </p>
    </main>
  );
}
