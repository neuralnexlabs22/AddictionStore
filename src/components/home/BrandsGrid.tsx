"use client";

import { mockData } from "@/data/mock";
import { motion } from "framer-motion";

export function BrandsGrid() {
  return (
    <section className="py-20 bg-black border-y border-[#222]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center text-2xl md:text-4xl font-extrabold uppercase tracking-tighter mb-12"
        >
          Featured <span className="text-brand-red">Brands</span>
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-8">
          {mockData.brands.map((brand, index) => (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, filter: "brightness(1.2)" }}
              className="bg-[#0D0D0D] border border-[#222] aspect-square flex items-center justify-center p-6 rounded-lg hover:border-brand-red/50 transition-colors cursor-pointer group"
            >
              {/* Replace with actual image in production. Using generic styling for mock. */}
              <div className="text-center">
                <span className="font-bold text-xl uppercase tracking-widest text-brand-muted group-hover:text-white transition-colors">
                  {brand.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
