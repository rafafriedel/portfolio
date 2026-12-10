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
  title: "Rafael Friedel | Front-End Engineer",
  description:
    "Front-End Engineer portfolio focused on React, TypeScript, scalable web applications, e-commerce, and API integrations.",
  keywords: [
    "Rafael Friedel",
    "Front-End Engineer",
    "Software Engineer",
    "React.js",
    "TypeScript",
    "Next.js",
    "VTEX IO",
    "FastStore"
  ],
  openGraph: {
    title: "Rafael Friedel | Front-End Engineer",
    description:
      "Portfolio with projects, case studies, and experience in enterprise e-commerce and web engineering.",
    url: "https://portfolio-rafael-friedel.vercel.app",
    siteName: "Rafael Friedel Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rafael Friedel | Front-End Engineer",
    description:
      "Portfolio with projects, case studies, and experience in enterprise e-commerce and web engineering.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
