import type { Metadata } from "next";
import localFont from "next/font/local";

import "./globals.css";
import { GameOfLifeBackground } from "@/components/GameOfLifeBackground";
import { Wizard } from "@/components/Wizard";
import { CommandPalette } from "@/components/CommandPalette";
import { CrtDisplay } from "@/components/CrtDisplay";
import { Analytics } from "@vercel/analytics/next";
import { siteTitle, siteUrl } from "@/lib/site";

const departureMono = localFont({
  src: "../public/fonts/DepartureMonoNerdFontMono-Regular.otf",
  variable: "--font-departure-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: "/favicon.jpg",
  },
  title: { default: siteTitle, template: `%s · ${siteTitle}` },
  authors: [{ name: "Sagar Sharma" }],
  description:
    "Sagar Sharma (bremsstrahlung) is an engineering student building AI tools and systems software. Explore his projects, research and writing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* fixed: apply saved theme before paint so dark-mode visitors never see a light flash */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(localStorage.getItem("theme")!=="light")document.documentElement.classList.add("dark");if(localStorage.getItem("crt")==="1")document.documentElement.classList.add("crt");if(localStorage.getItem("paper") === "0")document.documentElement.classList.add("paper-off")}catch(e){}',
          }}
        />
      </head>
      <body
        className={`${departureMono.variable} antialiased bg-page text-ink transition-colors duration-300`}
      >
        <GameOfLifeBackground />
        {children}
        <Wizard />
        <CommandPalette />
        <CrtDisplay />
        <Analytics />
      </body>
    </html>
  );
}
