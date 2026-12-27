import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { profile } from "./data/profile";
import { site } from "./data/site";
import "./globals.css";

const sans = Space_Grotesk({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const title = profile.name + " | Engenharia de software e IA aplicada";
const description =
  "Estudante da UNIFESP e técnico em Desenvolvimento de Sistemas. Conheça o SciTec OS, a integração do Leads Manager e o jogo COVID SURVIVOR.";
const images = site
  ? [
      {
        url: new URL("/social.png", site),
        alt: "Build Log de João Gabriel Vaz. Engenharia de software e IA aplicada. Projeto 01, SciTec OS.",
        width: 1200,
        height: 630,
      },
    ]
  : undefined;

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: profile.name }],
  metadataBase: site,
  alternates: site ? { canonical: site } : undefined,
  openGraph: {
    title,
    description,
    url: site,
    siteName: "Build Log · João Gabriel Vaz",
    locale: "pt_BR",
    type: "website",
    images,
  },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
