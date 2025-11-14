"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";
import React from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

export const Herosection = () => {
  return (
    <main className="h-screen relative flex flex-col justify-center items-center px-4 overflow-hidden">

      {/* Lottie Background Left */}
      <div className="
        absolute top-10 left-5
        w-40 h-40 md:w-56 md:h-56 lg:w-72 lg:h-72
        pointer-events-none opacity-60
        overflow-hidden -z-10
      ">
        <iframe
          src="https://lottie.host/embed/6abd3316-a62b-40ee-8784-8f69635331d8/zG1aEHBKrU.lottie"
          className="w-full h-full border-0"
        />
      </div>

      {/* Lottie Background Right */}
      <div className="
        absolute top-10 right-5
        w-40 h-40 md:w-56 md:h-56 lg:w-72 lg:h-72
        pointer-events-none opacity-60
        overflow-hidden -z-10
      ">
        <iframe
          src="https://lottie.host/embed/97405466-8ba6-4a91-b185-ba0280954329/XhTM7B6ZHM.lottie"
          className="w-full h-full border-0"
        />
      </div>

   
      <div className="
        absolute bottom-15 left-5
        w-44 h-44 md:w-60 md:h-60 lg:w-72 lg:h-72
        opacity-70 pointer-events-none -z-10
      ">
        <DotLottieReact
          src="https://lottie.host/68993104-871e-4594-8797-866d62c811e2/HpGhWnB5HJ.lottie"
          loop
          autoplay
        />
      </div>

      {/* Main Heading */}
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="
          text-4xl md:text-6xl font-extrabold text-center
          text-black tracking-tight relative
        "
      >
        The blogging platform powered by AI
        <span
          className="
            absolute left-1/2 -bottom-3 w-48 h-1
            bg-gradient-to-r from-blue-400 to-blue-600
            rounded-full -translate-x-1/2
            animate-underlineGlow
            drop-shadow-[0_0_12px_rgba(30,144,255,0.7)]
          "
        ></span>
      </motion.h2>

      {/* Subheading */}
      <motion.h3
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="
          text-xl md:text-3xl font-bold text-center mt-6
          bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600
          text-transparent bg-clip-text
          drop-shadow-[0_0_12px_rgba(30,144,255,0.45)]
          animate-gradientBlue
          bg-[length:250%_250%]
        "
      >
        Think. Write. Inspire.
      </motion.h3>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="
          max-w-4xl mx-auto
          text-lg md:text-2xl font-semibold text-center mt-8 leading-relaxed
          bg-gradient-to-r from-red-400 via-red-500 to-red-600
          text-transparent bg-clip-text
          animate-redFlow
          bg-[length:300%_300%]
          drop-shadow-[0_0_20px_rgba(255,0,0,0.35)]
        "
      >
        Transform your ideas into powerful, engaging content with a platform
        designed to think, learn, and create alongside you.
      </motion.p>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.6 }}
        className="
          flex mt-10 items-center
          bg-white/40 backdrop-blur-xl shadow-md
          px-7 py-2 rounded-full border border-white/30
        "
      >
        <Search className="text-blue-600 w-5 h-5 mr-2" />

        <input
          type="text"
          placeholder="Search articles..."
          className="
            w-56 md:w-80 bg-transparent 
            focus:outline-none text-gray-700 font-medium
          "
        />

        <button
          className="
            ml-3 px-5 py-2
            bg-blue-600 text-white rounded-full
            font-semibold hover:bg-blue-700
            transition-all
          "
        >
          Search
        </button>
      </motion.div>
    </main>
  );
};
