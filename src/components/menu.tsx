




"use client";

import React from "react";
import Button from "./assets/Button";
import { RiArrowDropDownLine } from "react-icons/ri";
import Man_Button from "./assets/Man_Button";
import Link from "next/link";

interface MenuProps {
  textColor?: string; // tailwind color class e.g. "text-white" or "text-black"
}

const Menu: React.FC<MenuProps> = ({ textColor = "text-white" }) => {
  return (
    <div>
      {/* Desktop Navigation */}
      <nav className="hidden lg:block">
        <ul className={`flex ${textColor} font-light gap-6`}>
         <Link href={"/"}>
         <li className="hover:underline cursor-pointer">Home</li> </Link> 

          <li>
            <Button
              name="Brands"
              arrow={<RiArrowDropDownLine className="text-2xl font-extralight" />}
              
              options={["Daniel Klein", "Santa Barbara Polo", "Casio"]}
            />
          </li>

          <li>
            <Man_Button
              name="Men"
              arrow={<RiArrowDropDownLine className="text-2xl font-extralight" />}
              subArrow={<RiArrowDropDownLine className="text-2xl font-extralight" />}
              options={[
                { label: "Casio", subOptions: ["Watches", "Accessories"] },
                { label: "Santa Polo", subOptions: ["Watches", "Belts"] },
                { label: "Dainel Klein", subOptions: ["Watches"] },
                { label: "New Arrivals" },
              ]}
            />
          </li>

          <li>
            <Man_Button
              name="Women"
              arrow={<RiArrowDropDownLine className="text-2xl font-extralight" />}
              subArrow={<RiArrowDropDownLine className="text-2xl font-extralight" />}
              options={[
                { label: "Casio", subOptions: ["Watches", "Accessories"] },
                { label: "Santa Polo", subOptions: ["Watches", "Belts"] },
                { label: "Dainel Klein", subOptions: ["Watches"] },
                { label: "New Arrivals" },
              ]}
            />
          </li>

          <li>
            <Man_Button
              name="Jewellery"
              arrow={<RiArrowDropDownLine className="text-2xl font-extralight" />}
              subArrow={<RiArrowDropDownLine className="text-2xl font-extralight" />}
              options={[
                { label: "Men" },
                { label: "Women" },
                { label: "Bracelets", subOptions: ["Men", "Women"] },
                { label: "New Arrivals" },
              ]}
            />
          </li>

       <Link href={"/smart-watches"}>
         <li className="hover:underline cursor-pointer">Smart Watches</li></Link> 

          <li>
            <Man_Button
              name="Sunglasses"
              arrow={<RiArrowDropDownLine className="text-2xl font-extralight" />}
              subArrow={<RiArrowDropDownLine className="text-2xl font-extralight" />}
              options={[
                { label: "Men" },
                { label: "Women" },
                { label: "New Arrivals" },
              ]}
            />
          </li>

       <Link href={"/outlets"}>
          <li className="hover:underline cursor-pointer">Our Outlets</li></Link>
        </ul>
      </nav>

      {/* Mobile Navigation */}
      <nav className="md:hidden">
        <ul className={`flex flex-col ${textColor} font-light gap-4 px-4 py-6`}>
          <Link href={"/"}>
          <li className="hover:underline cursor-pointer">Home</li>
          </Link>


          <li>
            <Button
              name="Brands"
              arrow={<RiArrowDropDownLine className="text-2xl font-extralight ml-[108px]" />}
              options={["Daniel Klein", "Santa Barbara Polo", "Casio"]}
            />
          </li>

          <li>
            <Man_Button
              name="Men"
              arrow={<RiArrowDropDownLine className="text-2xl font-extralight ml-[124px]" />}
              subArrow={<RiArrowDropDownLine className="text-2xl font-extralight" />}
              options={[
                { label: "Casio", subOptions: ["Watches", "Accessories"] },
                { label: "Santa Polo", subOptions: ["Watches", "Belts"] },
                { label: "Dainel Klein", subOptions: ["Watches"] },
                { label: "New Arrivals" },
              ]}
            />
          </li>

          <li>
            <Man_Button
              name="Women"
              arrow={<RiArrowDropDownLine className="text-2xl font-extralight ml-[102px]" />}
              subArrow={<RiArrowDropDownLine className="text-2xl font-extralight" />}
              options={[
                { label: "Casio", subOptions: ["Watches", "Accessories"] },
                { label: "Santa Polo", subOptions: ["Watches", "Belts"] },
                { label: "Dainel Klein", subOptions: ["Watches"] },
                { label: "New Arrivals" },
              ]}
            />
          </li>

          <li>
            <Man_Button
              name="Jewellery"
              arrow={<RiArrowDropDownLine className="text-2xl font-extralight ml-[94px]" />}
              subArrow={<RiArrowDropDownLine className="text-2xl font-extralight" />}
              options={[
                { label: "Men" },
                { label: "Women" },
                { label: "Bracelets", subOptions: ["Men", "Women"] },
                { label: "New Arrivals" },
              ]}
            />
          </li>
        <Link href={"/smart-watches"}>
          <li className="hover:underline cursor-pointer">Smart Watches</li></Link>

          <li>
            <Man_Button
              name="Sunglasses"
              arrow={<RiArrowDropDownLine className="text-2xl font-extralight ml-[81px]" />}
              subArrow={<RiArrowDropDownLine className="text-2xl font-extralight " />}
              options={[
                { label: "Men" },
                { label: "Women" },
                { label: "New Arrivals" },
              ]}
            />
          </li>

          <Link href={"/outlets"}>
          <li className="hover:underline cursor-pointer">Our Outlets</li></Link>
        </ul>
      </nav>
    </div>
  );
};

export default Menu;

