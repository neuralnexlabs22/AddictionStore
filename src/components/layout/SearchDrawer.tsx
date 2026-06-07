"use client";

import { X, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SearchDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchDrawer({ isOpen, onClose }: SearchDrawerProps) {
  const trendingSearches = ["Jordan 1", "Yeezy 350", "Dunk Low", "New Balance 550"];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-40"
          />

          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed top-0 left-0 w-full bg-brand-gray border-b border-[#222] z-50 p-6"
          >
            <div className="max-w-4xl mx-auto">
              <div className="flex justify-between items-center mb-6">
                <span className="font-bold text-xl tracking-wider uppercase">Search</span>
                <button onClick={onClose} className="p-2 hover:text-brand-red transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="relative mb-8">
                <input
                  type="text"
                  placeholder="SEARCH FOR PRODUCTS, BRANDS..."
                  className="w-full bg-black border border-[#333] text-white px-4 py-4 pl-12 focus:outline-none focus:border-brand-red transition-colors placeholder:text-brand-muted"
                  autoFocus
                />
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-brand-muted" />
              </div>

              <div>
                <h4 className="text-brand-muted text-sm uppercase mb-4 tracking-wider">Trending Searches</h4>
                <div className="flex flex-wrap gap-2">
                  {trendingSearches.map((term, index) => (
                    <button
                      key={index}
                      className="px-4 py-2 border border-[#333] rounded-full text-sm hover:bg-white hover:text-black transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
