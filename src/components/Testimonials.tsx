"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, Star } from "lucide-react";
import Link from "next/link";

const initialTestimonials: Array<{
  name: string;
  role: string;
  text: string;
  rating: number;
  color: string;
}> = [];

export default function Testimonials() {
  const [reviews, setReviews] = useState<typeof initialTestimonials>([]);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("tazvia_reviews_v2");
    if (saved) {
      try {
        setReviews(JSON.parse(saved));
      } catch (e) {
        setReviews(initialTestimonials);
      }
    } else {
      setReviews(initialTestimonials);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;

    const newReview = {
      name: name.trim(),
      role: "Verified Customer",
      text: text.trim(),
      rating: rating,
      color: rating === 5 ? "text-amber-500" : "text-[#3B7A24]"
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);
    localStorage.setItem("tazvia_reviews_v2", JSON.stringify(updated));

    setName("");
    setText("");
    setRating(5);
  };

  const handleDeleteReview = (textToDelete: string) => {
    const updated = reviews.filter((r) => r.text !== textToDelete);
    setReviews(updated);
    localStorage.setItem("tazvia_reviews_v2", JSON.stringify(updated));
  };

  return (
    <section className="py-24 relative overflow-hidden bg-white/5 dark:bg-black/5 border-t border-black/5 dark:border-white/5">
      <div className="container mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            What Our <span className="text-[#3B7A24]">Fans</span> Say
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg opacity-70 max-w-2xl mx-auto font-light"
          >
            Real feedback from customers who choose pure taste, health, and freshness daily.
          </motion.p>
        </div>

        {/* Dynamic Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          
          {/* Submit Review Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-3xl border border-black/10 dark:border-white/10 shadow-lg relative bg-white/40 dark:bg-black/20 backdrop-blur-xl"
          >
            <h3 className="text-2xl font-bold mb-6 text-foreground">Share Your Experience</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold mb-2 opacity-70">Your Name *</label>
                <input 
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Jane Doe"
                  className="w-full px-4 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-white/20 dark:bg-black/10 focus:outline-none focus:ring-2 focus:ring-[#3B7A24] focus:border-transparent transition-all placeholder:opacity-50 text-foreground"
                />
              </div>

              {/* Star Rating Selector */}
              <div>
                <label className="block text-sm font-semibold mb-2 opacity-70">Rating</label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="p-1 hover:scale-125 transition-transform duration-150 cursor-pointer"
                    >
                      <Star 
                        className={`w-7 h-7 transition-colors duration-150 ${
                          star <= (hoverRating || rating)
                            ? "text-amber-400 fill-amber-400"
                            : "text-foreground/20"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Review Text */}
              <div>
                <label className="block text-sm font-semibold mb-2 opacity-70">Your Review *</label>
                <textarea 
                  required
                  rows={4}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Tell us what you love about Tazvia juices..."
                  className="w-full px-4 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-white/20 dark:bg-black/10 focus:outline-none focus:ring-2 focus:ring-[#3B7A24] focus:border-transparent transition-all resize-none placeholder:opacity-50 text-foreground"
                />
              </div>

              {/* Submit Button */}
              <button 
                type="submit"
                className="w-full py-4 rounded-xl bg-[#3B7A24] text-white font-bold text-lg hover:bg-[#346C1F] hover:shadow-[0_0_20px_rgba(59,122,36,0.3)] transition-all duration-300 active:scale-95 cursor-pointer"
              >
                Submit Review
              </button>
            </form>
          </motion.div>

          {/* Testimonials List Column */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 w-full self-start">
            <AnimatePresence mode="popLayout">
              {reviews.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="col-span-1 md:col-span-2 glass p-12 text-center rounded-3xl border border-black/5 dark:border-white/5 opacity-80 flex flex-col items-center justify-center min-h-[300px]"
                >
                  <Quote className="w-12 h-12 text-[#3B7A24] opacity-25 mb-4" />
                  <p className="text-xl font-semibold text-foreground mb-2">No reviews yet</p>
                  <p className="text-sm opacity-60 max-w-sm">Be the first to share your fresh experience with Tazvia juices!</p>
                </motion.div>
              ) : (
                reviews.slice(0, 3).map((t, i) => (
                  <motion.div
                    key={t.name + i}
                    layout
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -20 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    className="glass p-8 rounded-3xl relative bg-white/30 dark:bg-black/10 border border-black/5 dark:border-white/5 shadow-md flex flex-col justify-between"
                  >
                    <div>
                      {/* Stars & Quote / Delete */}
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, idx) => (
                            <Star 
                              key={idx}
                              className={`w-4 h-4 ${
                                idx < t.rating 
                                  ? "text-amber-400 fill-amber-400" 
                                  : "text-foreground/10"
                              }`}
                            />
                          ))}
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleDeleteReview(t.text)}
                            className="p-2 rounded-full hover:bg-red-500/10 text-foreground/45 hover:text-red-500 transition-all duration-200 cursor-pointer hover:scale-110 active:scale-95"
                            title="Delete Review"
                          >
                            <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                              <line x1="10" y1="11" x2="10" y2="17" />
                              <line x1="14" y1="11" x2="14" y2="17" />
                            </svg>
                          </button>
                          <Quote className={`w-10 h-10 opacity-15 ${t.color}`} />
                        </div>
                      </div>

                      <p className="text-base italic mb-8 opacity-80 leading-relaxed">"{t.text}"</p>
                    </div>
                    
                    {/* User Profile */}
                    <div className="flex items-center gap-4 border-t border-black/5 dark:border-white/5 pt-4">
                      <div className="w-12 h-12 rounded-full bg-[#3B7A24]/10 text-[#3B7A24] flex items-center justify-center font-bold text-xl select-none">
                        {t.name[0]}
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground leading-tight">{t.name}</h4>
                        <p className="text-sm opacity-60 font-light">{t.role}</p>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* See All Reviews Button */}
        <div className="text-center mt-12">
          <Link 
            href="/reviews" 
            className="inline-block px-10 py-4 rounded-full border-2 border-[#3B7A24] text-[#3B7A24] hover:bg-[#3B7A24] hover:text-white font-bold transition-all duration-300 text-lg hover:shadow-[0_10px_30px_rgba(59,122,36,0.15)] cursor-pointer"
          >
            See All Reviews
          </Link>
        </div>

      </div>
    </section>
  );
}
