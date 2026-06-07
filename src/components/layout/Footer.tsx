"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-black border-t border-[#222] pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand & Newsletter */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <span className="font-bold text-3xl tracking-tighter uppercase">Addiction</span>
              <span className="text-brand-red font-bold text-3xl tracking-tighter uppercase"> Store</span>
            </Link>
            <p className="text-brand-muted mb-6 max-w-md">
              Premium sneakers and streetwear destination. 100% authentic products sourced globally.
            </p>
            <form className="flex max-w-md">
              <input 
                type="email" 
                placeholder="ENTER YOUR EMAIL" 
                className="bg-[#0D0D0D] border border-[#333] text-white px-4 py-3 flex-1 focus:outline-none focus:border-brand-red transition-colors text-sm"
              />
              <button 
                type="button"
                className="bg-brand-red text-white px-6 py-3 font-bold hover:bg-red-700 transition-colors flex items-center justify-center"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold tracking-wider uppercase mb-6 text-white">Quick Links</h4>
            <ul className="space-y-4">
              {['New Arrivals', 'Best Sellers', 'Release Calendar', 'Track Order', 'Contact Us'].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-brand-muted hover:text-brand-red transition-colors text-sm">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="font-bold tracking-wider uppercase mb-6 text-white">Policies</h4>
            <ul className="space-y-4">
              {['Shipping Policy', 'Returns & Exchanges', 'Terms of Service', 'Privacy Policy', 'FAQs'].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-brand-muted hover:text-brand-red transition-colors text-sm">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#222] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-brand-muted text-xs text-center md:text-left">
            &copy; {new Date().getFullYear()} Addiction Store. All rights reserved.
          </p>
          <div className="flex gap-4 text-brand-muted text-sm font-medium">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Facebook</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">YouTube</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
