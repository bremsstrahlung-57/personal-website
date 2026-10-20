"use client";

import { useEffect, useState } from "react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label="back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`button fixed bottom-[67px] left-5 z-40 bg-surface/80 px-3 py-2 text-xs text-ink transition-opacity duration-200 sm:left-8 ${visible ? "opacity-100" : "pointer-events-none opacity-0"}`}
    >
      ↑ top
    </button>
  );
}
