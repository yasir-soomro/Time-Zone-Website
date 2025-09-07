

"use client";
import React, { useState } from "react";
import { MdAccountCircle } from "react-icons/md";
import TextCarousel from "./embla/TextCarousel";
import { RiMenu2Fill, RiCloseLine } from "react-icons/ri";
import Image from "next/image";
import Menu from "./menu";
import Search_icons from "./assets/Search_icons";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Fixed Header */}
      <header className="w-full fixed top-0 left-0 z-50 bg-black">
        {/* Top welcome bar */}
        <TextCarousel />

        {/* Navbar Section */}
        <div className="w-full h-20 flex items-center justify-between px-4 md:px-8">
          {/* Left: Menu Icon (Mobile) */}
          <div className="md:hidden">
            <button onClick={() => setOpen(!open)}>
              {open ? (
                <RiCloseLine className="text-white text-3xl" />
              ) : (
                <RiMenu2Fill className="text-white text-3xl" />
              )}
            </button>
          </div>

          {/* Center: Logo */}
          <div className="flex items-center">
            <Image
              src="/logos.png"
              alt="Logo TimeZone Watches"
              width={150}
              height={150}
              className="object-contain"
              priority
            />
          </div>

          {/* Right: Desktop Menu + Search */}
          <div className="hidden md:flex items-center gap-10">
            <Menu textColor="text-white " />
          </div>
          <Search_icons color="text-white " />
        </div>
      </header>

      {/* Spacer for fixed navbar (prevents content being hidden under it) */}
      <div className="pt-32"></div>

      {/* Mobile Slide-in Drawer */}
      <div
        className={`fixed top-0 left-0 h-full w-3/4 bg-white transform transition-transform duration-300 ease-in-out z-50 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Close button inside drawer */}
        <div className="flex justify-end p-4">
          <button onClick={() => setOpen(false)}>
            <RiCloseLine className="text-black text-3xl" />
          </button>
        </div>

        {/* Mobile Menu */}
        <div className="px-6 ">
          <Menu textColor="text-black " 
          
          />
        </div>

        {/* Mobile Search */}
        <div className="border-t mt-6 pt-4 px-6 flex gap-4 items-center">
          <Search_icons color="text-black " />
          <MdAccountCircle className="text-2xl" />
        </div>
      </div>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;
