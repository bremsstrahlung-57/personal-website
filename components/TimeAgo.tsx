"use client";

import { useEffect, useState } from "react";

const absolute = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

function relative(from: number, now: number) {
  const minutes = Math.max(0, Math.floor((now - from) / 60000));
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return absolute.format(from);
}

export function TimeAgo({ iso }: { iso: string }) {
  const from = new Date(iso).getTime();
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const interval = setInterval(tick, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <time dateTime={iso} title={absolute.format(from)}>
      {now === null ? absolute.format(from) : relative(from, now)}
    </time>
  );
}
