import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, IBM_Plex_Serif } from "next/font/google";
import { Navbar } from "../components/Navbar/Navbar";
import { MotionProvider } from "../components/MotionProvider";

import "./globals.css";

/* Fontes do artigo "Kindle: a tela que ninguém consegue copiar":
   serifada nos títulos, sans no corpo, mono em rótulos e metadados. */
const plexSerif = IBM_Plex_Serif({
  variable: "--font-plex-serif",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
});

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const siteUrl = "https://axioslab.com.br";
const description =
  "Site pessoal de Elienai Soares: um laboratório com blog, leituras e projetos — notas sobre código, livros e as coisas que ele ainda está tentando entender.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Axios Lab — Elienai Soares",
    template: "%s — Axios Lab",
  },
  description,
  authors: [{ name: "Elienai Soares", url: siteUrl }],
  keywords: ["Elienai Soares", "Axios Lab", "blog", "livros", "desenvolvimento de software"],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "Axios Lab",
    title: "Elienai Soares — Axios Lab",
    description,
    images: [{ url: "/dev/IMG_01.jpeg", alt: "Elienai Soares — Axios Lab" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Elienai Soares — Axios Lab",
    description,
    images: ["/dev/IMG_01.jpeg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${plexSerif.variable} ${plexSans.variable} ${plexMono.variable} antialiased`}
      >
        <MotionProvider>
          <Navbar />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
