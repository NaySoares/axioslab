import type { Metadata } from "next";
import { Cormorant_Garamond, Geist_Mono } from "next/font/google";
import { Navbar } from "../components/Navbar/Navbar";
import { MotionProvider } from "../components/MotionProvider";

import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant-garamond",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
        className={`${geistMono.variable} ${cormorantGaramond.variable} antialiased`}
      >
        <MotionProvider>
          <Navbar />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
