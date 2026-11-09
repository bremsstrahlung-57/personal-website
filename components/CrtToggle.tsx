"use client";

import { useEffect, useState } from "react";
import { CRT_EVENT, isCrtOn, setCrt } from "@/lib/crt";

export function CrtToggle() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    setOn(isCrtOn());
    const sync = (event: Event) =>
      setOn((event as CustomEvent<boolean>).detail);
    window.addEventListener(CRT_EVENT, sync);
    return () => window.removeEventListener(CRT_EVENT, sync);
  }, []);

  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label="crt effect"
      title="crt effect"
      onClick={() => setCrt(!on)}
      className="button button-float fixed bottom-[113px] right-5 z-40 flex h-10 w-10 items-center justify-center !p-0 sm:right-8"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="block h-4 w-4"
      >
        <path d="m8 3 4 4 4-4" />
        <rect x="2" y="7" width="20" height="14" rx="3" />
        <path d="M6 12h.01M6 16h.01" />
      </svg>
    </button>
  );
}
