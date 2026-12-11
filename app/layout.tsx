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
  title: "AgentiX Projects — AI Consultant and AI Coach for your transformation project",
  description:
    "Describe your challenge. An AI Consultant and an AI Coach interview you station by station and turn your answers into a transformation concept and a change plan.",
  applicationName: "AgentiX Projects",
  keywords: [
    "AgentiX Projects",
    "AgXP",
    "AI consultant",
    "AI change coach",
    "transformation concept",
    "change plan",
  ],
  openGraph: {
    title: "AgentiX Projects",
    description:
      "An AI Consultant and an AI Coach, working your transformation project through with you. Currently in closed beta.",
    type: "website",
    siteName: "AgentiX Projects",
  },
  twitter: {
    card: "summary_large_image",
    title: "AgentiX Projects",
    description: "An AI Consultant and an AI Coach, working your transformation project through with you.",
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
