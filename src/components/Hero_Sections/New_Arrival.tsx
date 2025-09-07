
// "use client";

// import React, { useState, useEffect, useCallback } from "react";
// import { products } from "@/lib/products";
// import New_Arrival_ from "@/components/embla/New_Arrival_";
// import useEmblaCarousel from "embla-carousel-react";
// import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

// const New_Arrival = () => {
//   const [emblaRef, emblaApi] = useEmblaCarousel({
//     loop: true,
//     align: "center",
//     skipSnaps: false,
//   });

//   const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
//   const [nextBtnEnabled, setNextBtnEnabled] = useState(false);

//   const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
//   const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

//   const onSelect = useCallback(() => {
//     if (!emblaApi) return;
//     setPrevBtnEnabled(emblaApi.canScrollPrev());
//     setNextBtnEnabled(emblaApi.canScrollNext());
//   }, [emblaApi]);

//   useEffect(() => {
//     if (!emblaApi) return;
//     onSelect();
//     emblaApi.on("select", onSelect);
//     emblaApi.on("reInit", onSelect);
//   }, [emblaApi, onSelect]);

//   return (
//     <div className="w-full max-w-7xl mx-auto px-4">
//       <h1 className="text-2xl sm:text-3xl md:text-4xl text-center py-14 font-bold">
//         New Arrivals
//       </h1>

//       <div className="relative group">
//         {/* Embla Carousel */}
//         <div className="overflow-hidden" ref={emblaRef}>
//           <div className="flex gap-4">
//             {products.map((p, i) => (
//               <div
//                 key={i}
//                 className="flex-[0_0_80%] sm:flex-[0_0_45%] md:flex-[0_0_30%] lg:flex-[0_0_23%] min-w-0"
//               >
//                 <New_Arrival_ {...p} />
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Single Pair of Arrows */}
//         <button
//           onClick={scrollPrev}
//           disabled={!prevBtnEnabled}
//           className="absolute top-1/2 left-2 -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 disabled:opacity-50 z-10 transition opacity-0 group-hover:opacity-100"
//         >
//           <FiChevronLeft size={16} />
//         </button>
//         <button
//           onClick={scrollNext}
//           disabled={!nextBtnEnabled}
//           className="absolute top-1/2 right-2 -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 disabled:opacity-50 z-10 transition opacity-0 group-hover:opacity-100"
//         >
//           <FiChevronRight size={16} />
//         </button>
//       </div>

//       {/* View More Button */}
//       <div className="flex justify-center my-6">
//         <button className="bg-black px-6 py-2 text-white rounded-lg hover:bg-gray-800 transition font-medium">
//           View More
//         </button>
//       </div>
//     </div>
//   );
// };

// export default New_Arrival;


"use client";

import React, { useState, useEffect, useCallback } from "react";
import { products } from "@/lib/product";
// import { All_products_ } from "@/lib/all_products";
import New_Arrival_ from "@/components/embla/New_Arrival_";
import useEmblaCarousel from "embla-carousel-react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { motion } from "framer-motion";

const New_Arrival = () => {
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
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
        className="text-2xl sm:text-3xl md:text-4xl text-center py-14 font-bold"
      >
        New Arrivals
      </motion.h1>

      <div className="relative group">
        {/* Embla Carousel */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-4">
            {products.map((p, i) => (
              <motion.div
                key={i}
                className="flex-[0_0_80%] sm:flex-[0_0_45%] md:flex-[0_0_30%] lg:flex-[0_0_23%] min-w-0"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ scale: 1.05 }}
                viewport={{ once: true }}
              >
                <New_Arrival_ { ...p} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Animated Arrows */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollPrev}
          disabled={!prevBtnEnabled}
          className="absolute top-1/2 left-2 -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 disabled:opacity-50 z-10 transition opacity-0 group-hover:opacity-100"
        >
          <FiChevronLeft size={20} />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollNext}
          disabled={!nextBtnEnabled}
          className="absolute top-1/2 right-2 -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 disabled:opacity-50 z-10 transition opacity-0 group-hover:opacity-100"
        >
          <FiChevronRight size={20} />
        </motion.button>
      </div>

      {/* Animated View More Button */}
      <div className="flex justify-center my-6">
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="bg-black px-6 py-2 text-white rounded-lg hover:bg-gray-800 transition font-medium"
        >
          View More
        </motion.button>
      </div>
    </div>
  );
};

export default New_Arrival;

