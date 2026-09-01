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
    const intervalId = window.setInterval(changeImage, 5000);

    return () => {
      isMounted = false;
      window.clearInterval(intervalId);
      if (animationFrameRef.current !== null) {
        window.cancelAnimationFrame(animationFrameRef.current);
      }
      if (transitionTimeoutRef.current !== null) {
        window.clearTimeout(transitionTimeoutRef.current);
      }
    };
  }, [changeImage]);

  if (!imageSrc) return null;

  return (
    <div className="flex justify-center pt-8 pb-6 animate-in fade-in duration-1000">
      <div className="grid max-w-full">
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
          className={`col-start-1 row-start-1 max-w-full cursor-pointer object-contain transition-opacity duration-700 ease-in-out ${previousImageSrc && !isTransitioning ? "opacity-0" : "opacity-100"}`}
          onClick={changeImage}
        />
      </div>
    </div>
  );
};

export default RandomImage;
