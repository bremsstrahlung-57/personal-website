import Link from "next/link";
import type { ReactNode } from "react";
import Footer from "./Footer";

type SiteShellProps = {
  children: ReactNode;
  wide?: boolean;
};

export function SiteShell({ children, wide = false }: SiteShellProps) {
  return (
    <main className="relative min-h-screen overflow-hidden px-5 pb-28 pt-8 text-black dark:text-[#e4e4e4] sm:px-10">
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem] dark:bg-[#111] dark:bg-[linear-gradient(to_right,#333_1px,transparent_1px),linear-gradient(to_bottom,#333_1px,transparent_1px)]" />
      <div className={`mx-auto w-full ${wide ? "max-w-4xl" : "max-w-3xl"}`}>
        <nav className="mb-8 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 sm:text-sm">
          <Link
            href="/"
            className="transition-colors hover:text-black dark:hover:text-white"
          >
            bremsstrahlung
          </Link>
          <div className="flex items-center gap-4 sm:gap-6">
            <Link
              href="/projects"
              className="transition-colors hover:text-black dark:hover:text-white"
            >
              projects
            </Link>
            <Link
              href="/writing"
              className="transition-colors hover:text-black dark:hover:text-white"
            >
              writing
            </Link>
          </div>
        </nav>
        {children}
      </div>
      <Footer />
    </main>
  );
}
