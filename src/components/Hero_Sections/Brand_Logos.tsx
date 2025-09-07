





import Image from "next/image";
import React from "react";

const Brand_Logos = () => {
  return (
    <div className="w-full bg-black py-3 mt-12">
      <div className="relative w-full max-w-7xl mx-auto h-16 sm:h-20 md:h-28 lg:h-32 px-4">
        <Image
          src="/U-banner-2.avif"
          alt="Brand Logo"
          fill
          className="object-contain  sm:object-cover"
          priority
        />
      </div>
    </div>
  );
};

export default Brand_Logos;
