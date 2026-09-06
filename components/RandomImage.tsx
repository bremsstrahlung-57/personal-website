"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

const randomImage = (images: string[], currentImage?: string | null) => {
  const nextImages = images.filter((image) => image !== currentImage);
  return nextImages[Math.floor(Math.random() * nextImages.length)] ?? null;
};

const RandomImage = () => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [previousImageSrc, setPreviousImageSrc] = useState<string | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const imagesRef = useRef<string[]>([]);
  const imageSrcRef = useRef<string | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const transitionTimeoutRef = useRef<number | null>(null);

  const changeImage = useCallback(() => {
    const availableImages = imagesRef.current;
    if (!availableImages.length) return;

    const currentImage = imageSrcRef.current;
    const nextImage = randomImage(availableImages, currentImage);
    if (!nextImage) return;

    setPreviousImageSrc(currentImage);
    imageSrcRef.current = nextImage;
    setImageSrc(nextImage);
    setIsTransitioning(false);

    if (animationFrameRef.current !== null) {
      window.cancelAnimationFrame(animationFrameRef.current);
    }
    animationFrameRef.current = window.requestAnimationFrame(() => {
      setIsTransitioning(true);
      animationFrameRef.current = null;
    });

    if (transitionTimeoutRef.current !== null) {
      window.clearTimeout(transitionTimeoutRef.current);
    }
    transitionTimeoutRef.current = window.setTimeout(() => {
      setPreviousImageSrc(null);
      setIsTransitioning(false);
      transitionTimeoutRef.current = null;
    }, 700);
  }, []);

  useEffect(() => {
    let isMounted = true;

    const loadImages = async () => {
      const response = await fetch("/api/random-images");
      if (!response.ok) return;

      const loadedImages = (await response.json()) as string[];
      if (!isMounted || !loadedImages.length) return;

      imagesRef.current = loadedImages;
      const initialImage = randomImage(loadedImages);
      if (!initialImage) return;

      imageSrcRef.current = initialImage;
      setImageSrc(initialImage);
    };

    void loadImages();

    return () => {
      isMounted = false;
      if (animationFrameRef.current !== null) {
        window.cancelAnimationFrame(animationFrameRef.current);
      }
      if (transitionTimeoutRef.current !== null) {
        window.clearTimeout(transitionTimeoutRef.current);
      }
    };
  }, []);

  if (!imageSrc) return null;

  return (
    <div className="flex justify-center pt-8 pb-6 animate-in fade-in duration-1000">
      <button
        type="button"
        aria-label="Show another image"
        title="Click to show another image"
        onClick={changeImage}
        className="group relative block max-w-full border-0 bg-transparent p-0 text-left outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <div className="grid max-w-full transition-transform duration-300 group-hover:scale-[1.02]">
          {previousImageSrc && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={previousImageSrc}
              alt=""
              aria-hidden="true"
              className={`col-start-1 row-start-1 max-w-full object-contain transition-opacity duration-700 ease-in-out ${isTransitioning ? "opacity-0" : "opacity-100"}`}
            />
          )}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageSrc}
            alt=""
            className={`col-start-1 row-start-1 max-w-full object-contain transition-opacity duration-700 ease-in-out ${previousImageSrc && !isTransitioning ? "opacity-0" : "opacity-100"}`}
          />
        </div>

      </button>
    </div>
  );
};

export default RandomImage;
