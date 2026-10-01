import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
import { IBM_Plex_Mono } from "next/font/google";

import "./globals.css";
import { GameOfLifeBackground } from "@/components/GameOfLifeBackground";
import { CommandPalette } from "@/components/CommandPalette";

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  icons: {
    icon: "smile.jpg",
  },
  title: "bremsstrahlung",
  description: "Bottom Text",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${ibmPlexMono.variable} antialiased bg-page text-ink transition-colors duration-300`}
      >
        <GameOfLifeBackground />
        {children}
        <CommandPalette />
      </body>
    </html>
  );
}
