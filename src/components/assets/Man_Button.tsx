
"use client";

import Link from "next/link";
import React, { useState, useEffect, useRef } from "react";
// import { RiArrowDropDownLine } from "react-icons/ri";

interface Option {
  label: string;
  subOptions?: string[];
}

interface Ibutton {
  name: string;
  arrow?: React.ReactNode;
  subArrow?: React.ReactNode;
  options?: Option[];
}

const Man_Button = ({ name, arrow, subArrow, options }: Ibutton) => {
  const [isOpen, setIsOpen] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close dropdown if clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setOpenIndex(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleSubMenu = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div ref={menuRef} className="relative inline-block text-left">
      {/* Main Nav Button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-1 justify-between  font-light"
      >
    <span className="flex gap-2">    {name}       
        {/* {arrow} */}
        <span
          className={`transform transition-transform duration-500  ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        >
          {arrow}
       </span>    

        </span>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute left-0 mt-2 w-56 bg-white shadow-xl text-black rounded-xl border z-50">
          {options?.map((item, index) => (
            <div key={index}>
              <button
                onClick={() => item.subOptions && toggleSubMenu(index)}
                className="flex w-full items-center  px-4 py-2 text-left hover:bg-gray-100 font-medium"
              >
                {item.label}
                {item.subOptions && subArrow}
              </button>

              {/* Submenu */}
              {openIndex === index && item.subOptions && (
                <div className="px-2 pb-1">
                  {item.subOptions.map((sub, subIndex) => (
                    <button
                      key={subIndex}
                      className="block w-full text-left px-2 py-1 text-gray-700 hover:bg-gray-200 rounded"
                    >
                      {/* <Link href={`/collections/`}> */}
                          <Link href={`/collections/${sub.toLowerCase()}`}>

                      {sub}
                      </Link>

                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Man_Button;



