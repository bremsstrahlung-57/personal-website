"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";

const RandomImage = () => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);

  useEffect(() => {
    const images = [
      "/hopecore/gif1.gif",
      "/hopecore/gif2.gif",
      "/hopecore/gif3.gif",
      "/hopecore/image1.jpg",
      "/hopecore/image10.jpg",
      "/hopecore/image11.jpg",
      "/hopecore/image12.jpg",
      "/hopecore/image13.jpg",
      "/hopecore/image14.jpg",
      "/hopecore/image15.jpg",
      "/hopecore/image16.jpg",
      "/hopecore/image17.jpg",
      "/hopecore/image18.jpg",
      "/hopecore/image19.jpg",
      "/hopecore/image2.jpg",
      "/hopecore/image20.jpg",
      "/hopecore/image21.jpg",
      "/hopecore/image22.jpg",
      "/hopecore/image23.jpg",
      "/hopecore/image24.jpg",
      "/hopecore/image25.jpg",
      "/hopecore/image26.jpg",
      "/hopecore/image27.jpg",
      "/hopecore/image28.jpg",
      "/hopecore/image29.jpg",
      "/hopecore/image3.jpg",
      "/hopecore/image30.jpg",
      "/hopecore/image31.jpg",
      "/hopecore/image32.jpg",
      "/hopecore/image33.jpg",
      "/hopecore/image34.jpg",
      "/hopecore/image35.jpg",
      "/hopecore/image36.jpg",
      "/hopecore/image37.jpg",
      "/hopecore/image38.jpg",
      "/hopecore/image39.jpg",
      "/hopecore/image4.jpg",
      "/hopecore/image40.jpg",
      "/hopecore/image5.jpg",
      "/hopecore/image6.jpg",
      "/hopecore/image7.jpg",
      "/hopecore/image8.jpg",
      "/hopecore/image9.jpg",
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
        className="w-[300px] h-[300px] object-cover hover:scale-105 transition-transform duration-500"
        priority
      />
    </div>
  );
};

export default RandomImage;
