import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const sans = Space_Grotesk({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "João Gabriel Vaz — Desenvolvedor Full Stack & Dados",
  description:
    "Portfólio de João Gabriel Vaz, estudante de Ciência da Computação na UNIFESP e desenvolvedor Full Stack com foco em back-end, Java e dados.",
  openGraph: {
    title: "João Gabriel Vaz — Desenvolvedor Full Stack & Dados",
    description: "Projetos, experiências e caminhos em tecnologia.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
