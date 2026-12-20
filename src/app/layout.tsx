import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Unbounded } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const display = Unbounded({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://jeet-patel-portfolio-seven.vercel.app"),
  title: "Jeet Patel — AI / Agentic Systems Engineer",
  description:
    "Jeet Patel builds distributed backend systems, MCP and multi-agent workflows, enterprise integrations, and healthcare AI. Based in Boston, MA, open to relocate.",
  applicationName: "Jeet Patel",
  authors: [{ name: "Jeet Patel" }],
  keywords: [
    "Jeet Patel",
    "AI engineer",
    "agentic systems",
    "MCP",
    "full-stack AI",
    "forward deployed engineer",
    "Boston",
  ],
  openGraph: {
    title: "Jeet Patel — AI / Agentic Systems Engineer",
    description:
      "Distributed backends, MCP and multi-agent workflows, enterprise integrations, and healthcare AI.",
    type: "website",
    locale: "en_US",
    siteName: "Jeet Patel",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jeet Patel — AI / Agentic Systems Engineer",
    description:
      "Distributed backends, MCP and multi-agent workflows, enterprise integrations, and healthcare AI.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
