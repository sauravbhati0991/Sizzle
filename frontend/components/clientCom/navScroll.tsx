"use client";
import { useState, useEffect } from "react";

const NavScroll = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed top-0 left-0 w-full h-[60px] transition-all duration-300 ${
        scrolled ? " backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
    ></div>
  );
};

export default NavScroll;
