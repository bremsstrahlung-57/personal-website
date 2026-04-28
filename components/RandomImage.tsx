"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";

const RandomImage = () => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);

  useEffect(() => {
    const images = [
      "/hopecore/image1.jpg",
      "/hopecore/image2.jpg",
      "/hopecore/image3.jpg",
      "/hopecore/image4.jpg",
      "/hopecore/image5.jpg",
      "/hopecore/image6.jpg",
      "/hopecore/image7.jpg",
      "/hopecore/image8.jpg",
    ];
    const randomIndex = Math.floor(Math.random() * images.length);
    setImageSrc(images[randomIndex]);
  }, []);

  if (!imageSrc) return null;

  return (
    <div className="flex justify-center pt-8 pb-6 animate-in fade-in duration-1000">
      <Image
        src={imageSrc}
        alt=""
        width={300}
        height={300}
        className="w-[300px] h-[300px] object-cover"
        priority
      />
    </div>
  );
};

export default RandomImage;
