"use client";

import { useState, useEffect } from "react";
import { Menu, Search, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { MenuDrawer } from "./MenuDrawer";
import { CartDrawer } from "./CartDrawer";
import { SearchDrawer } from "./SearchDrawer";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`sticky top-0 w-full z-30 transition-all duration-300 ${
          isScrolled ? "bg-black/90 backdrop-blur-md border-b border-[#222] py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Left: Menu */}
            <div className="flex-1">
              <button 
                onClick={() => setIsMenuOpen(true)}
                className="p-2 -ml-2 hover:text-brand-red transition-colors focus:outline-none"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 text-center flex flex-col items-center justify-center overflow-hidden">
              <Link href="/" className="inline-flex items-baseline gap-1 flex-wrap justify-center">
                <span className="font-bold text-xl sm:text-2xl md:text-3xl tracking-tighter text-white">Addiction</span>
                <span className="text-brand-red font-bold text-xl sm:text-2xl md:text-3xl tracking-tighter">Store</span>
              </Link>
              <span className="text-[0.4rem] sm:text-[0.45rem] tracking-[0.1em] sm:tracking-[0.2em] text-gray-400 font-bold uppercase mt-1 text-center whitespace-nowrap">Premium | Unisex | Multibrand</span>
            </div>

            {/* Right: Actions */}
            <div className="flex-1 flex justify-end gap-2 sm:gap-4">
              <button 
                onClick={() => setIsSearchOpen(true)}
                className="p-2 hover:text-brand-red transition-colors focus:outline-none"
              >
                <Search className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
              <button 
                onClick={() => setIsCartOpen(true)}
                className="p-2 -mr-2 relative hover:text-brand-red transition-colors focus:outline-none"
              >
                <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-brand-red rounded-full"></span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Drawers */}
      <MenuDrawer isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <SearchDrawer isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
