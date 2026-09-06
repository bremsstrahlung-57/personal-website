"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import { useCallback, useEffect, useRef, useState } from "react";

type ProjectMediaItem = {
  title: string;
  type: "image" | "video";
  src: string;
};

const mediaByProject: Record<string, ProjectMediaItem[]> = {
  Daemon: [
    { title: "Daemon", type: "video", src: "/projects/daemon1.mp4" },
    { title: "Daemon preview", type: "image", src: "/projects/daemon3.jpg" },
  ],
  GETrekt: [
    { title: "GETrekt", type: "video", src: "/projects/getrekt.mp4" },
  ],
  Lodestone: [
    { title: "Lodestone", type: "video", src: "/projects/lodestone_demo.mp4" },
  ],
  lofi_radio_man: [
    { title: "lofi_radio_man", type: "image", src: "/projects/lofi_radio_man.jpg" },
  ],
  music_playr: [
    { title: "music_playr", type: "image", src: "/projects/music_playr.png" },
  ],
  Sunny: [{ title: "Sunny", type: "image", src: "/projects/sunny.jpg" }],
};

type ProjectMediaProps = {
  projectTitle: string;
};

export function ProjectMedia({ projectTitle }: ProjectMediaProps) {
  const media = mediaByProject[projectTitle];
  const [selectedMedia, setSelectedMedia] = useState<ProjectMediaItem | null>(null);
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
      <div className="mt-4 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
        {media.map((item) => (
          <figure key={item.src} className="overflow-hidden border border-line bg-surface">
            <button
              type="button"
              aria-label={`Open ${item.title} for a closer look`}
              title="Open for a closer look"
              onClick={() => openMedia(item)}
              className="group block w-full cursor-zoom-in border-0 bg-transparent p-0 text-left"
            >
              <div className="aspect-video w-full overflow-hidden">
                {item.type === "video" ? (
                  <video
                    src={item.src}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <Image
                    src={item.src}
                    alt={item.title}
                    width={640}
                    height={360}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                )}
              </div>
            </button>
            <figcaption className="px-3 py-2 text-sm text-muted">{item.title}</figcaption>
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
                className="absolute right-2 top-2 z-10 border border-white bg-black/80 px-3 py-1 text-sm text-white hover:bg-white hover:text-black"
              >
                close
              </button>
              {selectedMedia.type === "video" ? (
                <video
                  src={selectedMedia.src}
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
