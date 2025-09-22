"use client";

import mainSliderData from "@/data/mainSliderData";
import Image from "next/image";
import { useEffect, useState } from "react";

const MainSlider = () => {
  const [curInd, setCurInd] = useState(0);
  const totalSlides = mainSliderData.length;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurInd((prev) => (prev + 1) % totalSlides);
    }, 5000);

    return () => clearInterval(interval);
  }, [totalSlides]);

  return (
    <div className="w-full box-border px-3 sm:px-0 pt-32 flex  justify-center items-center">
      <div className="w-full sm:w-[70%] sm:min-w-[680px] shadow-lg rounded-lg">
        <div className="relative w-full">
          <div className=" relative h-72 overflow-hidden  rounded-lg md:h-96">
            {mainSliderData.map(({ id, src, alt }, index) => (
              <div
                key={id}
                className={`${
                  index === curInd ? "opacity-100" : "opacity-0"
                } transition-opacity duration-700 absolute top-0 left-0 w-full h-full ease-in-out`}
              >
                <Image
                  src={src}
                  alt={alt}
                  fill
                  priority={index === curInd}
                  className="object-cover rounded-lg"
                />
              </div>
            ))}
          </div>
          <div className=" absolute z-1 flex -translate-x-1/2 bottom-5 left-1/2 space-x-3">
            {mainSliderData.map((_, index) => (
              <button
                key={index}
                type="button"
                className={`w-2 cursor-pointer smd:w-3 h-2 smd:h-3 rounded-full ${
                  curInd === index ? "bg-white" : "bg-gray-400"
                }`}
                aria-label={`Slide ${index + 1}`}
                onClick={() => setCurInd(index)}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainSlider;
