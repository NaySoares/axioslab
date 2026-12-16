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
};

export default nextConfig;
