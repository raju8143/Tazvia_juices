"use client";

import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const juices = [
  {
    name: "Watermelon",
    desc: "Stay cool and hydrated with the fresh taste of watermelon.",
    ingredients: "Watermelon,Coconut water",
    
    image: "/images/Watermelon.jpeg",
    color: "from-[#fb7185]/30 to-transparent",
    textGradient: "from-rose-500 to-[#f97316]",
    imageClass: "",
  },
  {
    name: "Citronnade",
    desc: "Pure lemon refreshment with a crisp sparkling finish.",
    ingredients: "Lemon,Mint leaves,Basil Seeds",
    
    image: "/images/Cittronnade.jpeg",
    color: "from-[#fde68a]/30 to-transparent",
    textGradient: "from-yellow-400 to-[#f59e0b]",
    imageClass: "",
  },
  {
    name: "Galaxy drink",
    desc: "A vibrant butterfly pea refreshment crafted for natural glow and wellness.",
    ingredients: "blue butterfly pea flower, lemon, basil seeds",
    
    image: "/images/Galaxy_Drink.jpeg",
    color: "from-[#7dd3fc]/30 to-transparent",
    textGradient: "from-sky-400 to-[#8b5cf6]",
    imageClass: "",
  },
  {
    name: "Antioxidant Water",
    desc: "Crafted with antioxidants to refresh, hydrate, and revitalize naturally.",
    ingredients: "Beetroot,cucumber,lemon,basil seeds,Mint leaves",
    
    image: "/images/Antioxidant_water.jpeg",
    color: "from-[#f472b6]/30 to-transparent",
    textGradient: "from-fuchsia-500 to-[#a855f7]",
    imageClass: "",
  },
];

export default function FeaturedJuices() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const slideVariants: Variants = {
    hiddenRight: { x: 100, opacity: 0 },
    hiddenLeft: { x: -100, opacity: 0 },
    visible: { 
      x: 0, 
      opacity: 1, 
      transition: { duration: 0.6, ease: "easeOut" } 
    },
    exit: { 
      opacity: 0, 
      scale: 0.95,
      transition: { duration: 0.4 } 
    },
  };

  const nextJuice = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === juices.length - 1 ? 0 : prev + 1));
  };

  const prevJuice = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? juices.length - 1 : prev - 1));
  };

  const juice = juices[currentIndex];

  return (
    <section id="flavors" className="py-32 relative bg-white dark:bg-black/5 flex items-center justify-center overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold mb-4"
          >
            Freshness <motion.span 
              key={currentIndex}
              initial={{ opacity: 0.7, filter: "blur(4px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className={`text-transparent bg-clip-text bg-gradient-to-r ${juices[currentIndex].textGradient}`}
            >
              in Every Sip
            </motion.span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg opacity-70 max-w-2xl mx-auto font-light"
          >
            Experience the vibrant taste of nature with our premium, 100% natural fruit juices. No artificial colors, just pure energy and elegant taste.
          </motion.p>
        </div>

        {/* Carousel Container */}
        <div className="relative w-full max-w-6xl flex items-center justify-center min-h-[650px]">
          
          {/* Navigation Arrows */}
          <button 
            onClick={prevJuice}
            className="absolute left-0 md:-left-20 z-20 w-14 h-14 flex items-center justify-center rounded-full bg-white/50 dark:bg-black/20 backdrop-blur-md border border-black/5 dark:border-white/5 shadow-md hover:scale-110 hover:bg-white transition-all text-foreground cursor-pointer"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          <button 
            onClick={nextJuice}
            className="absolute right-0 md:-right-20 z-20 w-14 h-14 flex items-center justify-center rounded-full bg-white/50 dark:bg-black/20 backdrop-blur-md border border-black/5 dark:border-white/5 shadow-md hover:scale-110 hover:bg-white transition-all text-foreground cursor-pointer"
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          {/* Single Card AnimatePresence */}
          <div className="w-full max-w-4xl overflow-visible px-4">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                variants={slideVariants}
                initial={direction === 1 ? "hiddenRight" : "hiddenLeft"}
                animate="visible"
                exit="exit"
                className={`glass-card p-14 md:p-20 flex flex-col md:flex-row items-center justify-center gap-14 md:gap-24 relative overflow-hidden bg-gradient-to-br ${juice.color} shadow-2xl border-white/50 rounded-3xl`}
              >
                {/* Image Area */}
                <div className="w-72 h-72 md:w-96 md:h-96 relative flex-shrink-0 flex items-center justify-center">
                  <motion.div 
                    className="absolute inset-0 bg-white/20 dark:bg-black/10 rounded-full blur-3xl"
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <img 
                    src={juice.image} 
                    alt={juice.name} 
                    className={`w-full h-full object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.25)] relative z-10 ${juice.imageClass}`} 
                  />
                </div>
                
                {/* Text Area */}
                <div className="flex-1 text-center md:text-left flex flex-col justify-center">
                  <h3 className="text-5xl md:text-6xl font-extrabold mb-5 text-foreground tracking-tight">{juice.name}</h3>
                  <p className="text-xl opacity-80 mb-10 font-light leading-relaxed">{juice.desc}</p>
                  
                  <div className="mt-auto">
                    <h4 className="text-xs font-bold text-foreground/50 uppercase tracking-widest mb-3">Ingredients</h4>
                    <p className="text-lg font-semibold opacity-95 leading-relaxed">{juice.ingredients}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          
        </div>
        
        {/* Pagination Dots */}
        <div className="flex gap-2 mt-12">
          {juices.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDirection(idx > currentIndex ? 1 : -1);
                setCurrentIndex(idx);
              }}
              className={`h-2 rounded-full transition-all duration-300 ${idx === currentIndex ? "w-8 bg-[#486F37]" : "w-2 bg-black/10 dark:bg-white/20"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
