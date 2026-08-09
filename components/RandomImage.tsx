"use client";
import React, { useEffect, useState } from "react";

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
  "/randomimg/image61.jpg",
  "/randomimg/image62.jpg",
  "/randomimg/image63.jpg",
  "/randomimg/image64.jpg",
  "/randomimg/image65.jpg",
  "/randomimg/image66.jpg",
  "/randomimg/image67.jpg",
  "/randomimg/image7.jpg",
  "/randomimg/image8.jpg",
  "/randomimg/image9.jpg",
];

const randomImage = (currentImage?: string | null) => {
  const nextImages = images.filter((image) => image !== currentImage);
  return nextImages[Math.floor(Math.random() * nextImages.length)];
};

const RandomImage = () => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);

  useEffect(() => {
    setImageSrc(randomImage());
  }, []);

  if (!imageSrc) return null;

  return (
    <div className="flex justify-center pt-8 pb-6 animate-in fade-in duration-1000">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageSrc}
        alt=""
        className="max-w-full cursor-pointer object-contain"
        onClick={() => setImageSrc(randomImage(imageSrc))}
      />
    </div>
  );
};

export default RandomImage;
