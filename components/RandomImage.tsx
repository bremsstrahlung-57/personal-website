"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type Photo = { src: string; alt: string };

export default function RandomImage({ photos }: { photos: Photo[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setIndex(Math.floor(Math.random() * photos.length)));
    return () => cancelAnimationFrame(frame);
  }, [photos.length]);

  if (!photos.length) return null;

  function shuffle() {
    const step = 1 + Math.floor(Math.random() * (photos.length - 1));
    setIndex((index + step) % photos.length);
  }

  return (
    <figure className="mx-auto w-52 max-w-full text-center">
      <button
        type="button"
        onClick={shuffle}
        aria-label="Show another image"
        aria-describedby="photo-description"
        className="relative block w-full rotate-3 border-0 bg-[#f9f5e7] p-2 text-[#38352e] shadow-[2px_4px_8px_#0004] hover:rotate-0 focus-visible:rotate-0 motion-safe:transition-transform"
      >
        <span aria-hidden="true" className="absolute -top-2 left-1/2 z-10 h-5 w-20 -translate-x-1/2 -rotate-6 bg-[#dac798]/80" />
        <span className="relative block aspect-[6/5] bg-[#282828]">
          <Image {...photos[index]} fill sizes="192px" className="object-contain" />
        </span>
        <span className="block pt-2 text-xs">↻ shuffle</span>
      </button>
      <figcaption className="mt-4 text-xs">
        <span id="photo-description" aria-live="polite" className="sr-only">{photos[index].alt}</span>
        <Link href="/images" prefetch={false} className="link-dashed text-accent">open image shelf →</Link>
      </figcaption>
    </figure>
  );
}
