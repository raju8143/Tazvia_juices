"use client";

import { motion } from "framer-motion";
import { Leaf, HeartPulse, Sparkles, ShieldCheck } from "lucide-react";

const benefits = [
  { icon: Leaf, title: "100% Natural", desc: "Pure fruit extracts with no artificial additives." },
  { icon: HeartPulse, title: "Rich in Vitamins", desc: "Packed with essential vitamins and antioxidants." },
  { icon: ShieldCheck, title: "No Preservatives", desc: "Zero chemical preservatives or artificial sweeteners." },
  { icon: Sparkles, title: "Healthy Lifestyle", desc: "The perfect companion for your fitness journey." },
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Why Choose <span className="text-tazvia-kiwi">Tazvia?</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg opacity-70 max-w-2xl mx-auto"
          >
            We don't compromise on quality. Here's why our juices stand out from the rest.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {benefits.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-2xl flex items-start gap-4 hover:shadow-xl transition-shadow border-l-4 border-l-tazvia-kiwi"
            >
              <div className="bg-tazvia-kiwi/20 p-3 rounded-lg text-tazvia-kiwi">
                <item.icon className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="opacity-70 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
