"use client";

import { useEffect, useState } from "react";

export function VisitCounter() {
  const [count, setCount] = useState<number | null>(null);
  const [binary, setBinary] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch("/api/visits", { method: "POST" });
        if (response.ok) setCount((await response.json()).count);
      } catch {
        // Leave the counter hidden when the service is offline.
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  if (count === null) return null;
  const digits = count.toString(binary ? 2 : 10).padStart(binary ? 8 : 6, "0");

  return (
    <button
      type="button"
      aria-label={`${count} visits. Show in binary`}
      aria-pressed={binary}
      title={binary ? "Back to decimal" : "Switch to binary"}
      onClick={() => setBinary(!binary)}
      className="mt-6 inline-flex flex-wrap items-center justify-center gap-px border-0 bg-transparent p-1 text-xs text-muted shadow-none hover:text-accent"
    >
      <span className="mr-2">{binary ? "0b" : "visits"}</span>
      {[...digits].map((digit, index) => (
        <span key={index} className="bg-ink px-1 py-0.5 font-mono text-page">{digit}</span>
      ))}
    </button>
  );
}
