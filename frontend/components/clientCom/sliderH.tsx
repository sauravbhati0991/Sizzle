"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatedText, ArrowLeft, ArrowRight } from "./muiComp";
import OverviewCard from "./overviewCard";

interface Props {
  heading: string;
  field: boolean;
  data?: {
    name: string;
    rating: string;
    cuisine: string;
    restaurant_id: number;
    rating_count: string;
  }[];
}

const SliderH = ({ heading, field, data }: Props) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    const el = scrollRef.current;
    if (el) {
      setCanScrollLeft(el.scrollLeft > 0);
      setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
    }
  };

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    if (data?.length) {
      setTimeout(() => {
        updateScrollButtons();
      }, 0);
    }
    const handleScroll = () => updateScrollButtons();
    el.addEventListener("scroll", handleScroll);

    return () => el.removeEventListener("scroll", handleScroll);
  }, [data]);

  return (
    <div className="flex flex-col items-center bg-white">
      <div className="relative w-full flex px-10 text-3xl text-red-400 font-serif py-5 font-bold xs:text-4xl">
        <AnimatedText tagLine={heading} />
      </div>
      <div className="relative w-full">
        {canScrollLeft && (
          <div
            style={{
              backgroundImage:
                "linear-gradient(to left, rgba(255,255,255,0), rgba(255,255,255,1) 90%)",
            }}
            className="absolute left-2 z-2 h-full flex items-center justify-center"
          >
            <button
              onClick={scrollLeft}
              className="bg-red-200  p-2 rounded-full shadow cursor-pointer hover:scale-110 transition"
            >
              <ArrowLeft />
            </button>
          </div>
        )}
        {canScrollRight && (
          <div
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0), rgba(255,255,255,1) 90%)",
            }}
            className="absolute right-2 z-2 h-full flex items-center justify-center"
          >
            <button
              onClick={scrollRight}
              className="bg-red-200  p-2 rounded-full shadow cursor-pointer hover:scale-110 transition"
            >
              <ArrowRight />
            </button>
          </div>
        )}
        <div
          ref={scrollRef}
          className="flex overflow-x-scroll pb-8 hide-scroll-bar mx-4 "
        >
          <OverviewCard field={field} wrap={true} data={data} />
        </div>
      </div>
    </div>
  );
};

export default SliderH;
