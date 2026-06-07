"use client";

import { mockData } from "@/data/mock";
import { motion } from "framer-motion";

export function InstagramFeed() {
  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-4xl font-extrabold uppercase tracking-tighter flex items-center justify-center gap-3">
            <span className="text-brand-red">#</span>
            Join The <span className="text-brand-red">Community</span>
          </h2>
          <p className="text-brand-muted mt-2">@addiction_store</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-1 md:gap-4">
          {mockData.instagram.map((image, index) => (
            <motion.a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative aspect-square overflow-hidden group cursor-pointer bg-[#0a0a0a]"
            >
              <img
                src={image}
                alt="Instagram feed"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="font-bold text-white text-lg tracking-wider">VIEW</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
