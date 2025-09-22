"use client";
import { logoutMe } from "@/lib/logoutUser";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const ProfileOp = ({ username }: { username: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await logoutMe(username);
      router.push("/");
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <div
      ref={dropdownRef}
      className=" relative h-full bg-white min-w-[25%] border border-gray-300 shadow-md smd:min-w-[10%]  text-base text-black rounded-lg"
    >
      <div
        onClick={() => setIsOpen(!isOpen)}
        className={`h-full w-full flex cursor-pointer px-2 justify-evenly items-center rounded-lg ${
          isOpen ? "bg-red-400 text-white" : "liquid"
        }`}
      >
        <Image
          src="/default.png"
          alt={username}
          className=" object-contain rounded-full"
          width={33}
          height={33}
        />
        <span className="pl-2">{username}</span>
      </div>
      <div
        className={`absolute w-full text-sm left-0 mt-2 transform transition-all duration-400 ease-in-out origin-top ${
          isOpen
            ? " opacity-100 scale-100 visible"
            : " opacity-0 scale-60 invisible pointer-events-none"
        } rounded-md shadow-lg bg-white ring-1 ring-black text-gray-700 ring-opacity-5 p-1 space-y-1`}
      >
        <div className="block px-4 py-1.5 hover:bg-gray-100 active:bg-blue-100 cursor-pointer rounded-md">
          My Profile
        </div>
        <div className="block px-4 py-1.5 hover:bg-gray-100 active:bg-blue-100 cursor-pointer rounded-md">
          My Orders
        </div>
        <div className="block px-4 py-1.5 hover:bg-gray-100 active:bg-blue-100 cursor-pointer rounded-md">
          Settings
        </div>
        <hr />
        <div
          onClick={handleLogout}
          className="block px-4 bg-red-300 text-white py-1.5  hover:bg-red-400 cursor-pointer rounded-md"
        >
          Logout
        </div>
      </div>
    </div>
  );
};

export default ProfileOp;
