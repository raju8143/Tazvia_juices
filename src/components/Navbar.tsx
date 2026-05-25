"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "glass py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link 
          href="/" 
          onClick={(e) => {
            if (window.location.pathname === "/") {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="flex items-center gap-3 group cursor-pointer"
        >
          <div className="relative flex items-center justify-center h-20 w-20 rounded-full overflow-hidden transition-all duration-300 group-hover:scale-105">
            <img
              src="/images/Tazvia_Logo.png"
              alt="Tazvia Logo"
              className="h-full w-full object-cover rounded-full"
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className={`hidden md:flex items-center gap-8 font-medium transition-colors duration-300 ${isScrolled ? "text-foreground" : "text-white"}`}>
          <Link href="#flavors" className="hover:text-tazvia-mango transition-colors cursor-pointer">Flavors</Link>
          <Link href="#about" className="hover:text-tazvia-kiwi transition-colors cursor-pointer">About Us</Link>
          <Link href="#benefits" className="hover:text-tazvia-watermelon transition-colors cursor-pointer">Benefits</Link>
          <Link href="/reviews" className="hover:text-tazvia-berry transition-colors cursor-pointer">Reviews</Link>
          <Link href="#contact" className="hover:text-tazvia-mango transition-colors cursor-pointer">Contact</Link>
        </nav>

        {/* Mobile Toggle */}
        <button className={`md:hidden cursor-pointer ${isScrolled ? "text-foreground" : "text-white"}`} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden glass absolute top-full left-0 right-0 border-t border-white/20"
        >
          <nav className="flex flex-col items-center gap-6 py-8 font-medium">
            <Link href="#flavors" className="cursor-pointer" onClick={() => setIsOpen(false)}>Flavors</Link>
            <Link href="#about" className="cursor-pointer" onClick={() => setIsOpen(false)}>About Us</Link>
            <Link href="#benefits" className="cursor-pointer" onClick={() => setIsOpen(false)}>Benefits</Link>
            <Link href="/reviews" className="cursor-pointer" onClick={() => setIsOpen(false)}>Reviews</Link>
            <Link href="#contact" className="cursor-pointer" onClick={() => setIsOpen(false)}>Contact</Link>
          </nav>
        </motion.div>
      )}
    </motion.header>
  );
}
