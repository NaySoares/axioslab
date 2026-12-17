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
  "Portfólio e blog de Elienai Soares, desenvolvedor Full Stack (Java, React, APIs REST e Cloud) em Belém, PA, disponível para trabalho remoto.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Elienai Soares — Axios Lab",
    template: "%s — Axios Lab",
  },
  description,
  authors: [{ name: "Elienai Soares", url: siteUrl }],
  keywords: [
    "Elienai Soares",
    "desenvolvedor full stack",
    "Java",
    "React",
    "Spring Boot",
    "TypeScript",
    "APIs REST",
    "Axios Lab",
  ],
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
