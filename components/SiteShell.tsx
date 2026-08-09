import Link from "next/link";
import type { ReactNode } from "react";
import Footer from "./Footer";
import { GameOfLifeBackground } from "./GameOfLifeBackground";
import { GameOfLifeToggle } from "./GameOfLifeToggle";

type SiteShellProps = {
  children: ReactNode;
  wide?: boolean;
};

export function SiteShell({ children, wide = false }: SiteShellProps) {
  return (
    <main className="relative min-h-screen overflow-hidden px-5 pb-28 pt-8 text-ink sm:px-10">
      <GameOfLifeBackground />
      <GameOfLifeToggle />
      <div className={`mx-auto w-full ${wide ? "max-w-4xl" : "max-w-3xl"}`}>
        <nav className="mb-8 flex items-center justify-between text-xs text-muted sm:text-sm">
          <Link
            href="/"
            className="transition-colors hover:text-ink"
          >
            bremsstrahlung
          </Link>
          <div className="flex items-center gap-4 sm:gap-6">
            <Link
              href="/projects"
              className="transition-colors hover:text-ink"
            >
              projects
            </Link>
            <Link
              href="/writing"
              className="transition-colors hover:text-ink"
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
