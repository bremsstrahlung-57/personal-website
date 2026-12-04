"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type ShelfImage = { src: string; alt: string; width: number; height: number };

const imageSizes = "(min-width: 848px) 227px, (min-width: 768px) 28vw, (min-width: 640px) 40vw, 45vw";

export function ImageShelf({ images }: { images: ShelfImage[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<ShelfImage | null>(null);

  function openPreview(image: ShelfImage) {
    setSelected(image);
    dialogRef.current?.showModal();
  }

  if (!images.length) return <p className="pt-6 text-muted">No images on the shelf yet.</p>;

  return (
    <>
      <ul aria-label="Image collection" className="mt-6 columns-2 gap-2 sm:gap-3 md:columns-3">
        {images.map((image) => (
          <li key={image.src} className="mb-2 break-inside-avoid sm:mb-3">
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => openPreview(image)}
              className="block h-auto min-h-0 w-full min-w-0 cursor-zoom-in border-0 bg-surface p-0 shadow-none"
            >
              <Image
                {...image}
                sizes={imageSizes}
                className="block h-auto w-full"
              />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialogRef}
        aria-label="Image preview"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto max-h-[94dvh] max-w-[94vw] border-0 bg-page p-0 text-ink backdrop:bg-black/80"
      >
        <div className="p-3">
          <div className="mb-2 flex justify-end">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="min-h-10 border border-dashed border-accent bg-surface px-3 text-sm text-ink"
            >
              x
            </button>
          </div>
          {selected && (
            <Image
              {...selected}
              sizes="94vw"
              loading="eager"
              className="block h-auto max-h-[78dvh] w-auto max-w-full object-contain"
            />
          )}
        </div>
      </dialog>
    </>
  );
}
