



"use client";

import { Ibrands } from "@/lib/product";

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const Brands_embla = ({ Brand_image, Brand_Name, Arrow,slug }: Ibrands & { Arrow?: React.ReactNode }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ scale: 1.03 }}
      className="w-full bg-white border rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col overflow-hidden"
    >
        <Link href={`/collections/${slug}`}>

      {/* Image Section (full width) */}
      <motion.div
        className="relative w-full aspect-[10/9]"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.4 }}
      >
        <Image
          src={Brand_image}
          alt={Brand_Name}
          fill
          className="object-cover rounded-t-xl"
        />
      </motion.div>

      {/* Brand Name + Arrow */}
      <div className="flex items-center justify-center gap-5 p-4">
        <span className="font-semibold text-lg ">{Brand_Name}</span>
        {Arrow && (
          <motion.span
            whileHover={{ x: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="text-gray-700"
          >
            {Arrow}
          </motion.span>
        )}

      </div>
        </Link>

    </motion.div>
  );
};

export default Brands_embla;
