"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { projects, slugify, writings } from "@/data/portfolio";
import { isGameOfLifePaused, setGameOfLifePaused } from "@/lib/gameOfLife";

import { isCrtOn, setCrt } from "@/lib/crt";
import { isPaperOn, setPaper } from "@/lib/paper";
import { setBackgroundMode } from "@/lib/background";

const OPEN_EVENT = "command-palette:open";

type Command = { id: string; label: string; hint: string; run: () => void };

export function CommandPaletteTrigger() {
  return (
    <button
      type="button"
      aria-label="open command palette"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      title="Ctrl K, or press /"
      className="button button-float !px-2 !py-1 !text-[10px] max-sm:min-w-0"
    >
      <span className="sm:hidden">search</span>
      <span className="hidden sm:inline">Ctrl K</span>
    </button>
  );
}

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [themeIsDark, setThemeIsDark] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    returnFocus.current?.focus();
  }, []);

  const commands = useMemo<Command[]>(() => {
    const external = (url: string) => () =>
      window.open(url, "_blank", "noopener");
    return [
      {
        id: "home",
        label: "go home",
        hint: "/ · g h",
        run: () => router.push("/"),
      },
      {
        id: "projects",
        label: "go to projects",
        hint: "/projects · g p",
        run: () => router.push("/projects"),
      },
      {
        id: "writing",
        label: "go to writing",
        hint: "/writing · g w",
        run: () => router.push("/writing"),
      },
      {
        id: "theme",
        label: themeIsDark ? "switch to light mode" : "switch to dark mode",
        hint: "theme",
        // Footer owns the theme state, so drive its switch rather than duplicating it.
        run: () =>
          document
            .querySelector<HTMLInputElement>(
              'input[data-theme-toggle]',
            )
            ?.click(),
      },
      {
        id: "resume-view",
        label: "view resume",
        hint: "resume pdf",
        run: external("/resume/resume.pdf"),
      },
      {
        id: "resume-download",
        label: "download resume pdf",
        hint: "resume download",
        run: () => {
          const link = document.createElement("a");
          link.href = "/resume/resume.pdf";
          link.download = "sagar-sharma-resume.pdf";
          link.click();
        },
      },
      {
        id: "capture",
        label: "toggle full-page screenshot mode",
        hint: "capture · Esc to exit",
        run: () => document.documentElement.classList.toggle("capture"),
      },
      {
        id: "animation",
        label: "toggle background animation",
        hint: "pause resume background",
        run: () => setGameOfLifePaused(!isGameOfLifePaused()),
      },
      {
        id: "background-life",
        label: "use game of life background",
        hint: "background animated",
        run: () => setBackgroundMode("life"),
      },
      {
        id: "background-magnetic",
        label: "use magnetic field background",
        hint: "follows cursor",
        run: () => setBackgroundMode("magnetic"),
      },
      {
        id: "background-waves",
        label: "use contour waves background",
        hint: "background animated",
        run: () => setBackgroundMode("waves"),
      },
      {
        id: "background-off",
        label: "turn off animated background",
        hint: "background",
        run: () => setBackgroundMode("off"),
      },
      {
        id: "crt",
        label: "toggle crt scanlines",
        hint: "display",
        run: () => setCrt(!isCrtOn()),
      },
      {
        id: "paper",
        label: "toggle paper grain",
        hint: "texture",
        run: () => setPaper(!isPaperOn()),
      },
      {
        id: "wizard",
        label: "toggle Daemon the wizard",
        hint: "desktop pet",
        run: () => window.dispatchEvent(new Event("wizard:toggle")),
      },
      {
        id: "github",
        label: "open github",
        hint: "external",
        run: external("https://github.com/bremsstrahlung-57"),
      },
      {
        id: "twitter",
        label: "open twitter/x",
        hint: "external",
        run: external("https://x.com/sagar0x5"),
      },
      {
        id: "linkedin",
        label: "open linkedin",
        hint: "external",
        run: external("https://www.linkedin.com/in/sagar-sharma-20a467262/"),
      },
      {
        id: "images",
        label: "open image shelf",
        hint: "/images",
        run: () => router.push("/images"),
      },
      ...projects.map(({ title, meta }) => ({
        id: `project-${slugify(title)}`,
        label: title,
        hint: `project · ${meta}`,
        run: () => router.push(`/projects/${slugify(title)}`),
      })),
      ...writings.map(({ title, meta, href }) => ({
        id: `writing-${slugify(title)}`,
        label: title,
        hint: `writing ↗ · ${meta}`,
        run: external(href),
      })),
    ];
  }, [router, themeIsDark]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q
      ? commands.filter((command) =>
          `${command.label} ${command.hint}`.toLowerCase().includes(q),
        )
      : commands;
  }, [commands, query]);

  useEffect(() => {
    // "g" then p / w / h within a second jumps between pages.
    const goTo: Record<string, string> = {
      p: "/projects",
      w: "/writing",
      h: "/",
    };
    let armedUntil = 0;
    const onGo = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        target?.isContentEditable ||
        ["INPUT", "TEXTAREA", "SELECT"].includes(target?.tagName ?? "") ||
        document.querySelector('[role="dialog"]')
      ) {
        return;
      }
      const key = event.key.toLowerCase();
      if (Date.now() < armedUntil && goTo[key]) {
        armedUntil = 0;
        event.preventDefault();
        router.push(goTo[key]);
      } else if (key === "g") {
        armedUntil = Date.now() + 1000;
      } else {
        armedUntil = 0;
      }
    };
    window.addEventListener("keydown", onGo);

    const openPalette = () => {
      setThemeIsDark(document.documentElement.classList.contains("dark"));
      returnFocus.current = document.activeElement as HTMLElement | null;
      setQuery("");
      setActive(0);
      setOpen(true);
    };

    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target?.isContentEditable ||
        ["INPUT", "TEXTAREA", "SELECT"].includes(target?.tagName ?? "");

      if (event.key === "Escape" && !document.querySelector('[role="dialog"]')) {
        document.documentElement.classList.remove("capture");
      }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openPalette();
      } else if (
        event.key === "/" &&
        !typing &&
        !event.ctrlKey &&
        !event.metaKey
      ) {
        event.preventDefault();
        openPalette();
      }
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_EVENT, openPalette);
    return () => {
      window.removeEventListener("keydown", onGo);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_EVENT, openPalette);
    };
  }, [router]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (open && results[active]) {
      document.getElementById(`palette-${results[active].id}`)
        ?.scrollIntoView({ block: "nearest", behavior: "instant" });
    }
  }, [open, results, active]);

  if (!open) return null;

  const run = (command?: Command) => {
    if (!command) return;
    setOpen(false);
    command.run();
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((i) =>
        results.length ? (i - 1 + results.length) % results.length : 0,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      run(results[active]);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/35 px-4 pt-[12vh] backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="command palette"
        onKeyDown={onKeyDown}
        className="w-full max-w-[560px] overflow-hidden rounded-sm border-2 border-line bg-surface text-ink shadow-xl"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className="h-4 w-4 shrink-0 text-faint"
          >
            <circle
              cx="8.75"
              cy="8.75"
              r="5.75"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="m13 13 4 4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={
              results[active] ? `palette-${results[active].id}` : undefined
            }
            aria-label="Search projects, writing and commands"
            placeholder="Projects, writing, commands…"
            className="h-12 min-w-0 flex-1 bg-transparent text-[14px] outline-none placeholder:text-faint"
          />
          <kbd className="hidden rounded-sm border border-line bg-page px-1.5 py-0.5 text-[10px] text-muted sm:inline-block">
            ESC
          </kbd>
        </div>
        <ul
          id="palette-list"
          role="listbox"
          className="max-h-[min(60vh,420px)] overflow-y-auto p-2"
        >
          {results.length === 0 ? (
            <li className="px-3 py-8 text-center text-sm text-faint">
              No matches. Try a title or a tool.
            </li>
          ) : (
            results.map((command, i) => (
              <li
                key={command.id}
                id={`palette-${command.id}`}
                role="option"
                aria-selected={i === active}
                onMouseMove={() => setActive(i)}
                onClick={() => run(command)}
                className={`flex min-h-10 cursor-pointer items-center gap-3 rounded-md px-3 text-[13px] transition-colors ${
                  i === active
                    ? "bg-[color-mix(in_srgb,var(--gb-accent)_45%,transparent)] text-ink"
                    : "text-ink hover:bg-page"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded border text-[11px] ${
                    i === active
                      ? "border-line bg-surface text-accent"
                      : "border-line bg-page text-muted"
                  }`}
                >
                  ↵
                </span>
                <span className="min-w-0 flex-1 break-words">{command.label}</span>
                <span className="max-w-[40%] text-right text-[11px] text-muted">{command.hint}</span>
              </li>
            ))
          )}
        </ul>
        <div className="flex items-center justify-between border-t border-line px-4 py-2 text-[10px] text-muted">
          <span>g then p / w / h jumps to a page</span>
          <span className="flex items-center gap-2">
            <span>
              <kbd className="rounded-sm border border-line bg-page px-1 py-0.5">
                ↑
              </kbd>{" "}
              <kbd className="rounded-sm border border-line bg-page px-1 py-0.5">
                ↓
              </kbd>{" "}
              select
            </span>
            <span>
              <kbd className="rounded-sm border border-line bg-page px-1 py-0.5">
                ↵
              </kbd>{" "}
              run
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
