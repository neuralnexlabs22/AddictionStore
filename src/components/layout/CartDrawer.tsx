"use client";

import { X, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { mockData } from "@/data/mock";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  // Using a mock product for visual demonstration
  const cartItem = mockData.products[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-40"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed top-0 right-0 h-full w-[90vw] max-w-[450px] bg-brand-gray border-l border-[#222] z-50 flex flex-col"
          >
            <div className="flex justify-between items-center p-6 border-b border-[#222]">
              <span className="font-bold text-xl tracking-wider uppercase">Your Cart (1)</span>
              <button onClick={onClose} className="p-2 hover:text-brand-red transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {/* Mock Cart Item */}
              <div className="flex gap-4 border-b border-[#222] pb-6">
                <div className="w-24 h-24 bg-black rounded-lg overflow-hidden flex-shrink-0">
                  <img src={cartItem.images[0]} alt={cartItem.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="text-sm font-medium line-clamp-2">{cartItem.name}</h3>
                    <p className="text-xs text-brand-muted mt-1">Size: UK 9</p>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span className="font-semibold">₹{cartItem.discountedPrice.toLocaleString()}</span>
                    <button className="text-brand-muted hover:text-brand-red transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-6 border-t border-[#222] bg-black">
              <div className="flex justify-between mb-4">
                <span className="font-medium text-brand-muted">Subtotal</span>
                <span className="font-bold">₹{cartItem.discountedPrice.toLocaleString()}</span>
              </div>
              <button className="w-full bg-brand-red text-white py-4 font-bold tracking-wider uppercase hover:bg-red-700 transition-colors">
                Checkout
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
