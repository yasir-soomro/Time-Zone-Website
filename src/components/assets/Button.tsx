


"use client";
import React, { useState, useEffect, useRef } from "react";
import { Ibuttons } from "@/lib/menu";
import Link from "next/link";

const Button = ({ name, arrow, options }: Ibuttons) => {
  const [dropDown, setDropDown] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setDropDown(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={menuRef} className="relative">
      <button
        onClick={() => setDropDown((prev) => !prev)}
        className="flex gap-2 hover:underline outline-none"
      >
        {name}
        <span
          className={`transform transition-transform duration-500 ${
            dropDown ? "rotate-180" : "rotate-0"
          }`}
        >
          {arrow}
        </span>
      </button> 

      {dropDown && (
        <div className="absolute top-10 bg-white text-black w-52 py-4 px-2 space-y-1 shadow-xl rounded-lg  text-sm font-medium z-40">
          {options?.map((opt, idx) => (
            <div
              key={idx}
              className="hover:bg-gray-100 py-2 px-2 hover:underline cursor-pointer"
            >
                          <Link href={`/collections/${opt.toLowerCase().replace(/\s+/g, "-")}`}>

              {opt}
              </Link>

            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Button;
