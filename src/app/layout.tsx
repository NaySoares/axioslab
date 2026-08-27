import type { Metadata } from "next";
import { Cormorant_Garamond, Geist_Mono } from "next/font/google";
import { Navbar } from "../components/Navbar/Navbar";

import "./globals.css"

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant-garamond",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Axios Lab",
  description: "Um playground para entender como as coisas funcionam.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body
        className={`${geistMono.variable} ${cormorantGaramond.variable} antialiased`}
      >
         <Navbar />
        {children}
      </body>
    </html>
  );
}
