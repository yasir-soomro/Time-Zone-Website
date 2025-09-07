"use client";

import React from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const slides = [
  "⏰ Premium Watches at Best Prices",
  "🌍 Worldwide Shipping Available",
  "💎 Exclusive Time Zone Collections",
  "⚡ Limited Offers – Grab Yours Today!",
];

const TextCarousel = () => {
  const [emblaRef] = useEmblaCarousel(
    { loop: true, align: "center" },
    [Autoplay({ delay: 3000 })] // autoplay every 2.5s
  );

  return (
    <div
      ref={emblaRef}
      className="overflow-hidden w-full bg-[rgb(30,61,102)] 
                 h-10 sm:h-12 md:h-14 lg:h-16 
                 flex items-center "
    >
      <div className="flex">
        {slides.map((text, index) => (
          <div
            key={index}
            className="flex-[0_0_100%] flex items-center justify-center 
                       text-white 
                       text-sm sm:text-base md:text-lg lg:text-xl 
                       font-medium tracking-wide px-2 text-center"
          >
            {text}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TextCarousel;
