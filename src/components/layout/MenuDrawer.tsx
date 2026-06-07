"use client";

import { X, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

interface MenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MenuDrawer({ isOpen, onClose }: MenuDrawerProps) {
  const menuItems = [
    { label: "New Arrivals", href: "/new-arrivals", isRed: true },
    { label: "Sneakers", href: "/sneakers" },
    { label: "Apparel", href: "/apparel" },
    { label: "Accessories", href: "/accessories" },
    { label: "Brands", href: "/brands" },
    { label: "Sale", href: "/sale", isRed: true },
  ];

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
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed top-0 left-0 h-full w-[85vw] max-w-[400px] bg-brand-gray border-r border-[#222] z-50 flex flex-col"
          >
            <div className="flex justify-between items-center p-6 border-b border-[#222]">
              <span className="font-bold text-xl tracking-wider uppercase">Menu</span>
              <button onClick={onClose} className="p-2 hover:text-brand-red transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4">
              <nav className="flex flex-col">
                {menuItems.map((item, index) => (
                  <Link
                    key={index}
                    href={item.href}
                    onClick={onClose}
                    className={`flex items-center justify-between px-6 py-4 border-b border-[#222] hover:bg-black transition-colors ${
                      item.isRed ? "text-brand-red font-medium" : "text-white"
                    }`}
                  >
                    <span className="text-lg uppercase tracking-wider">{item.label}</span>
                    <ChevronRight className="w-5 h-5 text-brand-muted" />
                  </Link>
                ))}
              </nav>
            </div>
            
            <div className="p-6 border-t border-[#222] bg-black">
              <p className="text-sm text-brand-muted text-center">
                Need Help? <br/> WhatsApp us at +91 98765 43210
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
