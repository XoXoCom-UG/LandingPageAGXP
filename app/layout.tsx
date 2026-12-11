import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Reveal } from "@/components/site/reveal";
import { revealBoot } from "@/lib/reveal-boot";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono-face",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agentixprojects.com"),
  title: "AgentiX Projects — AI consulting, automated to the right expert",
  description:
    "Enter your IT, AI or business challenge. AgentiX analyses it, assigns the right consultant and methods, and writes the blueprint for you.",
  applicationName: "AgentiX Projects",
  keywords: [
    "AgentiX Projects",
    "AgXP",
    "AI consultant",
    "consulting methods",
    "AI consulting",
    "project planning",
  ],
  openGraph: {
    title: "AgentiX Projects",
    description:
      "Describe your project. AgentiX chooses the consultant, picks the methods and writes the document. Currently in closed beta.",
    type: "website",
    siteName: "AgentiX Projects",
  },
  twitter: {
    card: "summary_large_image",
    title: "AgentiX Projects",
    description: "Describe your project. AgentiX chooses the consultant, picks the methods and writes the document.",
  },
  icons: {
    icon: [{ url: "/mark.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A0A0B",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Hides the blocks that reveal on scroll before first paint — see components/site/reveal.tsx. */}
        <script dangerouslySetInnerHTML={{ __html: revealBoot }} />
      </head>
      <body>
        <Reveal />
        {children}
      </body>
    </html>
  );
}
