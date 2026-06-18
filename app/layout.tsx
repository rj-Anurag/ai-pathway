import type { Metadata } from "next";
import { Inter, Fira_Code } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AI Mastery Roadmap — Generative AI · Agentic AI · Context Engineering",
  description:
    "A production-grade, structured learning roadmap for Generative AI, Agentic AI, and Context Engineering. Curated resources from arXiv, Medium, Hugging Face, Anthropic, OpenAI, and more.",
  keywords: [
    "Generative AI",
    "Agentic AI",
    "Context Engineering",
    "LLM",
    "RAG",
    "Prompt Engineering",
    "LangChain",
    "Transformers",
    "Machine Learning Roadmap",
  ],
  authors: [{ name: "AI Mastery Roadmap" }],
  openGraph: {
    title: "AI Mastery Roadmap",
    description: "Master Generative AI, Agentic AI, and Context Engineering with curated learning paths.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Mastery Roadmap",
    description: "Master Generative AI, Agentic AI, and Context Engineering.",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${firaCode.variable} font-sans bg-gray-950 text-gray-100 antialiased`}>
        {children}
      </body>
    </html>
  );
}
