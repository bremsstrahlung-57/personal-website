import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
import { JetBrains_Mono, Sixtyfour } from "next/font/google";

import "./globals.css";

const geistSans = JetBrains_Mono({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const sixtyFour = Sixtyfour({
  variable: "--font-sixty-four",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  icons: {
    icon: "smile.jpg",
  },
  title: "bremsstrahlung",
  description: "better days are coming",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${sixtyFour.variable} antialiased bg-white dark:bg-[#111] text-black dark:text-[#e4e4e4] transition-colors duration-300`}
      >
        {children}
      </body>
    </html>
  );
}
