

"use client";

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";

const Brands_Banner = () => {
  const banners = [
    { src: "/banner-001.webp", alt: "Luxury Watches" },
    { src: "/banner-002.webp", alt: "Classic Styles" },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
      {banners.map((banner, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: i * 0.2 }}
          className="relative  aspect-[12/5] sm:aspect-[4/3] lg:aspect-[21/9]  overflow-hidden shadow-lg cursor-pointer"
        >
          <Image
            src={banner.src}
            alt={banner.alt}
            fill
            className="object-contain object-center hover:scale-105 transition-transform duration-500"
            priority={i === 0}
          />

          {/* Overlay for readability */}
          
        </motion.div>
      ))}
    </div>
  );
};

export default Brands_Banner;

