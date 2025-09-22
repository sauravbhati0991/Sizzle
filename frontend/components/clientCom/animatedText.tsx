"use client";
import { useEffect, useRef } from "react";
import { animate, stagger } from "@motionone/dom";
import { splitText } from "motion-plus";

const Animatedtext = ({ tagLine }: { tagLine: string }) => {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const triggered = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || triggered.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          triggered.current = true;
          document.fonts.ready.then(() => {
            el.classList.remove("invisible");
            const { words } = splitText(el);
            animate(
              words,
              { opacity: [0, 1], y: [10, 0] },
              {
                duration: 2,
                easing: "ease-out",
                delay: stagger(0.05),
              }
            );
          });
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <h1 ref={containerRef} className="h1  font-semibold sm:font-bold invisible">
      {tagLine}
    </h1>
  );
};

export default Animatedtext;
