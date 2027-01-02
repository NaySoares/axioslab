import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Site 100% estático: o conteúdo entra por commit (Markdown em content/posts).
  // Isso permite hospedar tanto na Vercel quanto em S3 + CloudFront.
  output: "export",
  trailingSlash: true,
  images: {
    // A exportação estática não tem o otimizador de imagens do servidor Next.
    unoptimized: true,
  },
  // Os posts são mini-sites estáticos em public/blog/<slug>/index.html e os
  // links apontam para /blog/<slug>/. Em produção o servidor resolve o
  // diretório, mas o `next dev` não: sem este rewrite, clicar num post
  // localmente cai no not-found. Com output: "export" os rewrites são
  // ignorados no build, então produção não muda — só o dev passa a resolver.
  async rewrites() {
    return [
      {
        source: "/blog/:slug/",
        destination: "/blog/:slug/index.html",
      },
    ];
  },
};

export default nextConfig;
