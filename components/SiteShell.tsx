import Link from "next/link";
import type { ReactNode } from "react";
import Footer from "./Footer";

import { CommandPaletteTrigger } from "./CommandPalette";
import { BackToTop } from "./BackToTop";



type SiteShellProps = {
  children: ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  return (
    <main
      id="main"
      className="relative min-h-screen overflow-hidden px-5 pb-28 pt-8 text-ink sm:px-10"
    >
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-surface focus:px-3 focus:py-2 focus:text-sm focus:text-ink"
      >
        skip to content
      </a>
      <BackToTop />

      <div className="mx-auto w-full max-w-3xl">

        <nav
          aria-label="primary"
          className="mb-8 flex flex-wrap items-center justify-between gap-y-3 text-xs text-muted sm:text-sm"
        >
          <Link href="/" className="transition-colors hover:text-ink">
            [ bremsstrahlung ]
          </Link>
          <div className="ml-auto flex items-center gap-3 sm:gap-6">
            <Link href="/projects" className="transition-colors hover:text-ink">
              <span className="hidden sm:inline">[ </span>projects<span className="hidden sm:inline"> ]</span>
            </Link>
            <Link href="/writing" className="transition-colors hover:text-ink">
              <span className="hidden sm:inline">[ </span>writing<span className="hidden sm:inline"> ]</span>
            </Link>
            <CommandPaletteTrigger />
          </div>
        </nav>
        <div id="content">{children}</div>
      </div>
      <Footer />
    </main>
  );
}
