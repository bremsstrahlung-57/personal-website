"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";

const images = [
  "/randomimg/gif1.gif",
  "/randomimg/gif2.gif",
  "/randomimg/gif3.gif",
  "/randomimg/gif4.gif",
  "/randomimg/image1.jpg",
  "/randomimg/image10.jpg",
  "/randomimg/image11.jpg",
  "/randomimg/image12.jpg",
  "/randomimg/image13.jpg",
  "/randomimg/image14.jpg",
  "/randomimg/image15.jpg",
  "/randomimg/image16.jpg",
  "/randomimg/image17.jpg",
  "/randomimg/image18.jpg",
  "/randomimg/image19.jpg",
  "/randomimg/image2.jpg",
  "/randomimg/image20.jpg",
  "/randomimg/image21.jpg",
  "/randomimg/image22.jpg",
  "/randomimg/image23.jpg",
  "/randomimg/image24.jpg",
  "/randomimg/image25.jpg",
  "/randomimg/image26.jpg",
  "/randomimg/image27.jpg",
  "/randomimg/image28.jpg",
  "/randomimg/image29.jpg",
  "/randomimg/image3.jpg",
  "/randomimg/image30.jpg",
  "/randomimg/image31.jpg",
  "/randomimg/image32.jpg",
  "/randomimg/image33.jpg",
  "/randomimg/image34.jpg",
  "/randomimg/image35.jpg",
  "/randomimg/image36.jpg",
  "/randomimg/image37.jpg",
  "/randomimg/image38.jpg",
  "/randomimg/image39.jpg",
  "/randomimg/image4.jpg",
  "/randomimg/image40.jpg",
  "/randomimg/image41.jpg",
  "/randomimg/image42.jpg",
  "/randomimg/image43.jpg",
  "/randomimg/image44.jpg",
  "/randomimg/image45.jpg",
  "/randomimg/image46.jpg",
  "/randomimg/image47.jpg",
  "/randomimg/image48.jpg",
  "/randomimg/image49.jpg",
  "/randomimg/image5.jpg",
  "/randomimg/image50.jpg",
  "/randomimg/image51.jpg",
  "/randomimg/image52.jpg",
  "/randomimg/image53.jpg",
  "/randomimg/image54.jpg",
  "/randomimg/image55.jpg",
  "/randomimg/image56.jpg",
  "/randomimg/image57.jpg",
  "/randomimg/image58.jpg",
  "/randomimg/image59.jpg",
  "/randomimg/image6.jpg",
  "/randomimg/image60.jpg",
  "/randomimg/image61.jpg",
  "/randomimg/image62.jpg",
  "/randomimg/image63.jpg",
  "/randomimg/image64.jpg",
  "/randomimg/image65.jpg",
  "/randomimg/image66.jpg",
  "/randomimg/image67.jpg",
  "/randomimg/image68.jpg",
  "/randomimg/image69.jpg",
  "/randomimg/image7.jpg",
  "/randomimg/image70.jpg",
  "/randomimg/image71.jpg",
  "/randomimg/image72.jpg",
  "/randomimg/image73.jpg",
  "/randomimg/image74.jpg",
  "/randomimg/image75.jpg",
  "/randomimg/image76.jpg",
  "/randomimg/image77.jpg",
  "/randomimg/image78.jpg",
  "/randomimg/image79.jpg",
  "/randomimg/image8.jpg",
  "/randomimg/image80.jpg",
  "/randomimg/image81.jpg",
  "/randomimg/image82.jpg",
  "/randomimg/image83.jpg",
  "/randomimg/image84.jpg",
  "/randomimg/image85.jpg",
  "/randomimg/image86.jpg",
  "/randomimg/image87.jpg",
  "/randomimg/image9.jpg",
];

const randomImage = (currentImage?: string | null) => {
  const nextImages = images.filter((image) => image !== currentImage);
  return nextImages[Math.floor(Math.random() * nextImages.length)];
};

const RandomImage = () => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [previousImageSrc, setPreviousImageSrc] = useState<string | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const imageSrcRef = useRef<string | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const transitionTimeoutRef = useRef<number | null>(null);

  const changeImage = useCallback(() => {
    const currentImage = imageSrcRef.current;
    const nextImage = randomImage(currentImage);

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
    const initialImage = randomImage();
    imageSrcRef.current = initialImage;
    setImageSrc(initialImage);

    const intervalId = window.setInterval(changeImage, 10000);

    return () => {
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
