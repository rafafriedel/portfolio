import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-rafael-friedel.vercel.app"),
  title: "Rafael Friedel | Desenvolvedor Front-End",
  description:
    "Portfólio de Rafael Friedel, desenvolvedor Front-End com foco em React, TypeScript, e-commerce (VTEX IO, FastStore) e integrações com APIs.",
  keywords: [
    "Rafael Friedel",
    "Desenvolvedor Front-End",
    "Front-End Developer",
    "React.js",
    "TypeScript",
    "Next.js",
    "VTEX IO",
    "FastStore",
  ],
  openGraph: {
    title: "Rafael Friedel | Desenvolvedor Front-End",
    description:
      "Projetos, estudos de caso e experiência com e-commerce corporativo e desenvolvimento web.",
    url: "https://portfolio-rafael-friedel.vercel.app",
    siteName: "Rafael Friedel — Portfólio",
    locale: "pt_BR",
    alternateLocale: ["en_US"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rafael Friedel | Desenvolvedor Front-End",
    description:
      "Projetos, estudos de caso e experiência com e-commerce corporativo e desenvolvimento web.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
