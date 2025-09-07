




"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Santa_products } from "@/lib/product";
import useEmblaCarousel from "embla-carousel-react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Daneil_Polo from "../embla/Daneil_Polo";
import { motion } from "framer-motion";

const Santa_Brands_Watches = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    skipSnaps: false,
  });

  const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
  const [nextBtnEnabled, setNextBtnEnabled] = useState(false);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setPrevBtnEnabled(emblaApi.canScrollPrev());
    setNextBtnEnabled(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <div className="w-full max-w-7xl mx-auto px-4">
      {/* Animated Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", type: "spring" }}
        className="text-2xl sm:text-3xl md:text-4xl text-center py-14 font-bold"
      >
        Santa Barabara P&RC
      </motion.h1>

      <div className="relative group">
        {/* Embla Carousel */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-4">
            {Santa_products.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.2,
                  ease: "easeOut",
                }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="flex-[0_0_80%] sm:flex-[0_0_45%] md:flex-[0_0_30%] lg:flex-[0_0_23%] min-w-0"
              >
                <Daneil_Polo {...p} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Arrows with smooth fade in/out */}
        <motion.button
          onClick={scrollPrev}
          disabled={!prevBtnEnabled}
          initial={{ opacity: 0 }}
          animate={{ opacity: prevBtnEnabled ? 1 : 0 }}
          whileHover={{ scale: 1.15 }}
          transition={{ duration: 0.4 }}
          className="absolute top-1/2 left-2 -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 disabled:opacity-30 z-10"
        >
          <FiChevronLeft size={20} />
        </motion.button>

        <motion.button
          onClick={scrollNext}
          disabled={!nextBtnEnabled}
          initial={{ opacity: 0 }}
          animate={{ opacity: nextBtnEnabled ? 1 : 0 }}
          whileHover={{ scale: 1.15 }}
          transition={{ duration: 0.4 }}
          className="absolute top-1/2 right-2 -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 disabled:opacity-30 z-10"
        >
          <FiChevronRight size={20} />
        </motion.button>
      </div>

      {/* Animated View More Button */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="flex justify-center my-6"
      >
        <motion.button
          whileHover={{
            scale: 1.05,
            backgroundColor: "#1f2937", // gray-800
          }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="bg-black px-6 py-2 text-white rounded-lg font-medium"
        >
          View More
        </motion.button>
      </motion.div>
    </div>
  );
};

export default Santa_Brands_Watches;
