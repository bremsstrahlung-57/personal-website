"use client";

import { useState } from "react";

type CopyInstallCommandProps = {
  command: string;
};

export function CopyInstallCommand({ command }: CopyInstallCommandProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="flex shrink-0 items-center gap-3">
      <button
        type="button"
        className="inline-flex h-8 w-8 appearance-none items-center justify-center border-0 bg-transparent p-0 text-muted transition-colors hover:text-accent"
        aria-label="Copy install command"
        title="Copy install command"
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
      <span aria-live="polite" className="text-xs text-muted">
        {status === "copied"
          ? "copied"
          : status === "error"
            ? "copy failed"
            : ""}
      </span>
    </div>
  );
}
