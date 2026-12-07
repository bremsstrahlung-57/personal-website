import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";

import "./globals.css";
import { GameOfLifeBackground } from "@/components/GameOfLifeBackground";
import { CommandPalette } from "@/components/CommandPalette";
import { CrtDisplay } from "@/components/CrtDisplay";
import { Analytics } from "@vercel/analytics/next";

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000",
  ),
  icons: {
    icon: "/favicon.jpg",
  },
  title: "bremsstrahlung",
  description:
    "Sagar Sharma: third-year engineering student working on AI, systems and the web. Projects, research and writing.",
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
        className={`${jetBrainsMono.variable} antialiased bg-page text-ink transition-colors duration-300`}
      >
        <GameOfLifeBackground />
        {children}
        <CommandPalette />
        <CrtDisplay />
        <Analytics />
      </body>
    </html>
  );
}
