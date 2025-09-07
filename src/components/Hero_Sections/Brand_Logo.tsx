


import Image from "next/image";
import React from "react";

const Brand_Logo = () => {
  return (
    <div className="w-full bg-black py-4">
      <div className="relative w-full max-w-7xl mx-auto h-16 sm:h-20 md:h-28 lg:h-32">
        <Image
          src="/logo-banner.webp"
          alt="Brand Logo"
          fill
          className="object-contain md:object-cover object-center"
          priority
        />
      </div>
    </div>
  );
};

export default Brand_Logo;
