"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import { useCallback, useEffect, useRef, useState } from "react";
import type { PortfolioItem } from "@/data/portfolio";

type ProjectMediaItem = { title: string; src: string } & (
  | { type: "image" }
  | { type: "video"; poster: string }
);

const mediaByProject: Record<string, ProjectMediaItem[]> = {
  Bob: [{ title: "Bob", type: "image", src: "/projects/bob.png" }],
  Modelfoil: [
    { title: "Modelfoil", type: "image", src: "/projects/modelfoil.png" },
  ],
  lofi_radio_man: [
    {
      title: "lofi_radio_man",
      type: "image",
      src: "/projects/lofi_radio_man.jpg",
    },
  ],
  music_playr: [
    { title: "music_playr", type: "image", src: "/projects/music_playr.png" },
  ],
  Sunny: [{ title: "Sunny", type: "image", src: "/projects/sunny.png" }],
};


type ProjectMediaProps = {
  projectTitle: string;
  demo?: PortfolioItem["demo"];
  sizes?: string;
};

export function ProjectMedia({
  projectTitle,
  demo,
  sizes = "(min-width: 512px) 448px, calc(100vw - 40px)",
}: ProjectMediaProps) {
  const media: ProjectMediaItem[] | undefined = demo
    ? [{ title: projectTitle, type: "video", ...demo }]
    : mediaByProject[projectTitle];
  const [selectedMedia, setSelectedMedia] = useState<ProjectMediaItem | null>(
    null,
  );
  const [isVisible, setIsVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const transitionTimeoutRef = useRef<number | null>(null);

  const openMedia = useCallback((item: ProjectMediaItem) => {
    if (transitionTimeoutRef.current !== null) {
      window.clearTimeout(transitionTimeoutRef.current);
    }

    setIsClosing(false);
    setIsVisible(false);
    setSelectedMedia(item);
    transitionTimeoutRef.current = window.setTimeout(() => {
      setIsVisible(true);
      transitionTimeoutRef.current = null;
    }, 20);
  }, []);

  const closeMedia = useCallback(() => {
    if (!selectedMedia) return;

    if (transitionTimeoutRef.current !== null) {
      window.clearTimeout(transitionTimeoutRef.current);
    }

    setIsClosing(true);
    setIsVisible(false);
    transitionTimeoutRef.current = window.setTimeout(() => {
      setSelectedMedia(null);
      setIsClosing(false);
      transitionTimeoutRef.current = null;
    }, 200);
  }, [selectedMedia]);

  useEffect(() => {
    if (!selectedMedia) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMedia();
    };
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedMedia, closeMedia]);

  useEffect(() => {
    return () => {
      if (transitionTimeoutRef.current !== null) {
        window.clearTimeout(transitionTimeoutRef.current);
      }
    };
  }, []);

  if (!media) return null;

  return (
    <>
      <div className="mt-4 grid max-w-md grid-cols-1 gap-3">
        {media.map((item) => (
          <figure
            key={item.src}
            className="overflow-hidden border border-line bg-surface"
          >
            <button
              type="button"
              aria-label={item.type === "video" ? `Play ${item.title} demo` : `Open ${item.title} for a closer look`}
              onClick={() => openMedia(item)}
              className={`group block w-full border-0 bg-transparent p-0 text-left ${item.type === "video" ? "cursor-pointer" : "cursor-zoom-in"}`}
            >
              <div className="relative aspect-video w-full overflow-hidden">
                <Image
                  src={item.type === "video" ? item.poster : item.src}
                  alt=""
                  fill
                  sizes={sizes}
                  className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
                />
                {item.type === "video" && (
                  <span aria-hidden="true" className="absolute bottom-2 left-2 bg-surface px-2 py-1 text-xs text-ink">
                    ▶ Play demo
                  </span>
                )}
              </div>
            </button>
          </figure>
        ))}
      </div>

      {selectedMedia &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedMedia.title} preview`}
            className={`fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 transition-opacity duration-200 ${isVisible ? "opacity-100" : "opacity-0"}`}
            onClick={closeMedia}
          >
            <div
              className={`relative flex max-h-[70vh] max-w-[70vw] items-center justify-center rounded border border-white/40 bg-black p-2 shadow-2xl transition-transform duration-200 ${isVisible && !isClosing ? "scale-100 opacity-100" : "scale-95 opacity-0"}`}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Close preview"
                autoFocus
                onClick={closeMedia}
                className="button absolute right-2 top-2 z-10 bg-black/60 !border-white !px-3 !py-1 !text-sm !text-white backdrop-blur-sm"
              >
                close
              </button>
              {selectedMedia.type === "video" ? (
                <video
                  src={selectedMedia.src}
                  poster={selectedMedia.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  className="max-h-[64vh] max-w-[68vw] object-contain"
                />
              ) : (
                <Image
                  src={selectedMedia.src}
                  alt={selectedMedia.title}
                  width={1600}
                  height={1000}
                  sizes="68vw"
                  className="max-h-[64vh] max-w-[68vw] object-contain"
                />
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
