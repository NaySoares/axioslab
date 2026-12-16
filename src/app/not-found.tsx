import Link from "next/link";
import { BackgroundGrid } from "@/src/components/BackgroundGrid";
import { Footer } from "@/src/components/Footer";

export default function NotFound() {
  return (
    <BackgroundGrid>
      <main className="relative mx-auto flex min-h-[80vh] w-full max-w-3xl flex-col items-start justify-center px-4 pb-16 pt-28 font-sans sm:px-8">
        <p className="font-geistMono text-xs uppercase tracking-[3px] text-torii">404</p>
        <h1 className="mt-4 font-display text-4xl font-bold text-textPrimary md:text-5xl">
          Esta página não existe
        </h1>
        <p className="mt-4 font-body text-lg font-light text-textSecondary">
          O endereço pode ter mudado ou o post ainda não foi publicado.
        </p>
        <div className="mt-8 flex flex-wrap gap-4 font-geistMono text-sm">
          <Link href="/" className="text-textPrimary underline decoration-torii decoration-2 underline-offset-4">
            Voltar para o início
          </Link>
          <Link href="/blog/" className="text-textPrimary underline decoration-torii decoration-2 underline-offset-4">
            Ir para o blog
          </Link>
        </div>
      </main>
      <Footer />
    </BackgroundGrid>
  );
}
