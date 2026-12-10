import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Aditya Jaiswal — AI Full-Stack Developer",
  description:
    "Portfolio of Aditya Jaiswal, AI Full-Stack Developer & Software Engineer building production SaaS, AI assistants and WhatsApp automation with Next.js, FastAPI, NestJS and LLMs.",
  keywords: [
    "Aditya Jaiswal",
    "AI Full-Stack Developer",
    "Software Engineer",
    "Next.js",
    "FastAPI",
    "NestJS",
    "Claude",
    "Portfolio",
  ],
  openGraph: {
    title: "Aditya Jaiswal — AI Full-Stack Developer",
    description:
      "Production SaaS, AI assistants and business automation — built end to end.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${display.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
