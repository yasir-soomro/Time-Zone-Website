"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 py-12 px-6">
      {/* Top grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Logo Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col items-center lg:items-start space-y-2 text-center lg:text-left"
        >
          <Image
            src="/logos.png"
            alt="TimeZone Watches logo"
            width={160}
            height={160}
            className="object-contain w-36 sm:w-44"
            priority
          />
          <Image
            src="/afzal.jpg"
            alt="Afzal (Founder)"
            width={150}
            height={150}
            className="object-cover rounded-full w-24 h-24 sm:w-28 sm:h-28"
            priority
          />
        </motion.div>

        {/* About Us */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center sm:text-left"
        >
          <h2 className="text-lg font-semibold text-white mb-3">About Us</h2>
          <p className="text-sm leading-relaxed">
            For 19 years, we&apos;ve been a top retail chain in Karachi,
            specializing in watches, glasses, and jewelry, representing
            Daniel Klein and Santa Barbara Polo & Racquet Club.
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.nav
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="flex flex-col items-center sm:items-start space-y-2"
          aria-label="Quick links"
        >
          <h2 className="text-lg font-semibold text-white mb-3">Quick Links</h2>
          <Link href="/" className="hover:text-white transition text-sm">Search</Link>
          <Link href="/" className="hover:text-white transition text-sm">Daniel Klein</Link>
          <Link href="/" className="hover:text-white transition text-sm">Santa Barbara P&RC</Link>
          <Link href="/" className="hover:text-white transition text-sm">Casio</Link>
        </motion.nav>

        {/* Contact Info */}
        <motion.address
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
          className="not-italic text-center sm:text-left space-y-1"
        >
          <h2 className="text-lg font-semibold text-white mb-3">Get in touch</h2>
          <p className="text-sm">Shop # G-13,</p>
          <p className="text-sm">Ground Floor Dolmen Mall Hyderi</p>
          <p className="font-medium text-sm">+92 334 0111155</p>
        </motion.address>
      </div>

      {/* Social Icons with tooltips */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.1 }}
        viewport={{ once: true }}
        className="flex justify-center flex-wrap gap-6 mt-10"
      >
        {/* Each icon wrapper MUST be relative + group */}
        <Link
          href="https://www.facebook.com/share/1FB15vo159/"
          aria-label="Facebook"
        //   title="Facebook"
          className="relative group inline-block"
        >
          <Image
            src="/facebook.webp"
            alt="Facebook"
            width={30}
            height={30}
            className="transition transform hover:scale-110 rounded-full bg-none"
          />
          {/* Tooltip */}
          <span
            className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2
                       rounded bg-gray-800 px-2 py-1 text-xs text-white
                       opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0
                       group-focus-within:opacity-100 group-focus-within:translate-y-0
                       transition duration-200 ease-out z-10 whitespace-nowrap shadow"
          >
            Facebook
          </span>
        </Link>

        <Link
          href="https://github.com/muhammad-afzal557
"
          aria-label="GitHub"
        //   title="GitHub"
          className="relative group inline-block"
        >
          <Image
            src="/github.jpg"
            alt="GitHub"
            width={30}
            height={30}
            className="transition transform hover:scale-110 rounded-full invert bg-black"
          />
          <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 rounded bg-gray-800 px-2 py-1 text-xs text-white opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 transition duration-200 ease-out z-10 whitespace-nowrap shadow">
            GitHub
          </span>
        </Link>

        <Link
          href="https://www.linkedin.com/in/muhammad-afzal-soomro-259717260 "

          aria-label="LinkedIn"
        //   title="LinkedIn"
          className="relative group inline-block"
        >
          <Image
            src="/linkdeIn.jpg"
            alt="LinkedIn"
            width={30}
            height={30}
            className="transition transform hover:scale-110 rounded-full"
          />
          <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 rounded bg-gray-800 px-2 py-1 text-xs text-white opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 transition duration-200 ease-out z-10 whitespace-nowrap shadow">
            LinkedIn
          </span>
        </Link>

        <Link
          href="https://www.youtube.com/@YCTP-nb2mr"
          aria-label="YouTube"
        //   title="YouTube"
          className="relative group inline-block"
        >
          <Image
            src="/youtube.avif"
            alt="YouTube"
            width={30}
            height={30}
            className="transition transform hover:scale-110 rounded-full"
          />
          <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 rounded bg-gray-800 px-2 py-1 text-xs text-white opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 transition duration-200 ease-out z-10 whitespace-nowrap shadow">
            YouTube
          </span>
        </Link>
      </motion.div>

      {/* Bottom */}
      <div className="text-center text-gray-500 text-sm mt-8 border-t border-gray-700 pt-4">
        © {new Date().getFullYear()} TimeZone Watches. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;

