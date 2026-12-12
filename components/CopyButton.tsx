"use client";

import { useEffect, useState } from "react";

type CopyButtonProps = {
  value: string;
  label: string;
};

export function CopyButton({ value, label }: CopyButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  useEffect(() => {
    if (status !== "copied") return;
    const timer = setTimeout(() => setStatus("idle"), 1800);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  };

  return (
    <span
      className="relative inline-flex shrink-0"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setStatus("idle");
      }}
    >
      <button
        type="button"
        className="inline-flex h-8 w-8 min-w-0 appearance-none items-center justify-center border-0 bg-transparent p-0 text-muted shadow-none transition-colors hover:text-accent"
        aria-label={label}
        title={label}
        onClick={copy}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
        >
          <rect x="8" y="8" width="13" height="13" rx="2" />
          <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
        </svg>
      </button>
      <span role="status" className="absolute right-0 top-full z-10 w-max max-w-[min(75vw,18rem)] break-all bg-surface px-2 py-1 text-xs text-ink shadow empty:hidden">
        {status === "copied"
          ? "copied"
          : status === "error"
            ? <span tabIndex={0} className="select-all">{value}</span>
            : ""}
      </span>
    </span>
  );
}
