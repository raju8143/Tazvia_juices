"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#486F37] via-[#5B8448]/80 via-60% to-white dark:to-[#1c1917] transition-colors duration-500" />

      {/* Centered Premium Content (Logo, Tagline, and Button) */}
      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center justify-center text-center min-h-screen pt-20">
        <h1 className="text-7xl md:text-[150px] font-serif font-bold text-white/25 uppercase flex items-baseline justify-center pointer-events-none select-none">
          <span className="text-[2em] leading-none mr-[-0.08em] font-medium">T</span>
          <span className="tracking-wide">azvia</span>
        </h1>

        <p className="mt-4 text-lg md:text-3xl tracking-[0.4em] uppercase text-white/25 pointer-events-none select-none mb-12">
          Simply Pure, Simply Tazvia
        </p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
        >
          <a
            href="#flavors"
            className="inline-block px-12 py-5 rounded-full bg-white text-[#486F37] font-extrabold text-xl hover:scale-105 hover:shadow-[0_0_50px_rgba(255,255,255,0.5)] transition-all duration-300"
          >
            Discover Flavors
          </a>
        </motion.div>
      </div>
    </section>
  );
}
