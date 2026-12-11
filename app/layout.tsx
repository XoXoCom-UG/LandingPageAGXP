import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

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
  title: "AgentiX Projects — Describe your project. AgentiX does the consulting.",
  description:
    "Type your challenge in your own words. AgentiX chooses the right consultant, picks the consulting methods your project needs and writes the whole document for you.",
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
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
