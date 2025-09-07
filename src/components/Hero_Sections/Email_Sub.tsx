

"use client";
import React from "react";

const Email_Sub = () => {
  return (
    <div className="w-full bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto flex flex-col items-center text-center px-4">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl font-semibold">
          Subscribe to our emails
        </h1>
        <p className="text-gray-600 mt-2 text-sm sm:text-base">
          Be the first to know about new collections and exclusive offers.
        </p>

        {/* Input & Button */}
        <div className="mt-6 w-full flex flex-col sm:flex-row items-center gap-3">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full sm:flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          />
          <button className=" sm:w-auto px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
};

export default Email_Sub;
