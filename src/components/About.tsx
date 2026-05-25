"use client";

import { motion } from "framer-motion";



export default function About() {
  return (
    <section id="about" className="py-24 bg-gradient-to-br from-[#F0FBEF] via-[#DBF6CA] to-[#BDF0A0] text-stone-900 relative overflow-hidden shadow-xl border-y border-stone-300/40">
      {/* Decorative blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[60%] rounded-full bg-[#486F37]/5 blur-3xl" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[60%] rounded-full bg-[#8bc34a]/10 blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#3B7A24]">
              The Tazvia Story
            </h2>
            <p className="text-lg md:text-xl text-stone-800 opacity-95 mb-6 leading-relaxed font-light">
              It all started with a simple belief: nature provides everything we need to feel vibrant and alive. We source only the finest, 100% organic fruits, 
            
            
              every drop is pressed fresh daily. Zero artificial colors. Zero preservatives. Just the pure, unadulterated taste of freshness in every sip.
            </p>
            
            <button className="px-10 py-4 rounded-full border-2 border-[#3B7A24] text-[#3B7A24] hover:bg-[#3B7A24] hover:text-white font-bold transition-all duration-300 text-lg hover:shadow-[0_10px_30px_rgba(59,122,36,0.15)]">
              Read Our Mission
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
