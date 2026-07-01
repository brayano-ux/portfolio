import type { Metadata } from "next";
import { Syne, JetBrains_Mono } from "next/font/google";
import "@/lib/fontawesome";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portfolio | Développeur Full-Stack — 20 ans, motivé",
  description:
    "Portfolio d'un développeur de 20 ans passionné. Projets, compétences et parcours — construire l'avenir, ligne par ligne.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${syne.variable} ${jetbrains.variable} h-full`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
