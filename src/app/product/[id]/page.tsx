"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { mockData } from "@/data/mock";
import { ProductGallery } from "@/components/product/ProductGallery";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { MessageCircle, ShoppingBag, Zap, Minus, Plus } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const product = mockData.products.find(p => p.id === id) || mockData.products[0];
  
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);

  return (
    <>
      <Navbar />
      <main className="flex-grow bg-white text-black py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-8 font-medium">
            <Link href="/" className="hover:text-brand-red transition-colors">Home</Link>
            <span>/</span>
            <Link href={`/category/${product.category.toLowerCase()}`} className="hover:text-brand-red transition-colors">{product.category}</Link>
            <span>/</span>
            <span className="text-black line-clamp-1">{product.name}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left: Gallery */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <ProductGallery images={product.images} />
            </motion.div>

            {/* Right: Details */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col"
            >
              <div className="mb-6">
                <h2 className="text-gray-500 uppercase tracking-widest font-bold mb-2">{product.brand}</h2>
                <h1 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight mb-4 leading-tight">
                  {product.name}
                </h1>
                <div className="flex items-end gap-4 border-b border-gray-200 pb-6">
                  <span className="text-brand-red font-bold text-3xl">
                    ₹{product.discountedPrice.toLocaleString()}
                  </span>
                  {product.originalPrice > product.discountedPrice && (
                    <>
                      <span className="text-gray-400 text-lg line-through mb-1">
                        ₹{product.originalPrice.toLocaleString()}
                      </span>
                      <span className="bg-black text-white text-xs font-bold px-2 py-1 uppercase tracking-wider mb-1 ml-2">
                        Sale
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Size Selector */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-bold uppercase tracking-wider">Select Size</span>
                  <button className="text-sm text-gray-500 hover:text-brand-red transition-colors underline underline-offset-4">Size Guide</button>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 border uppercase font-medium transition-all ${
                        selectedSize === size
                          ? "border-black bg-black text-white"
                          : "border-gray-300 text-gray-700 hover:border-black"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mb-8">
                <span className="font-bold uppercase tracking-wider block mb-4">Quantity</span>
                <div className="flex items-center border border-gray-300 w-32 h-12">
                  <button 
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="flex-1 h-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="flex-1 text-center font-medium">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(q => q + 1)}
                    className="flex-1 h-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-4 mb-8">
                <div className="flex gap-4">
                  <button className="flex-1 bg-black text-white py-4 font-bold tracking-widest uppercase hover:bg-gray-900 transition-colors flex items-center justify-center gap-2">
                    <ShoppingBag className="w-5 h-5" />
                    Add to Cart
                  </button>
                  <button className="flex-1 bg-brand-red text-white py-4 font-bold tracking-widest uppercase hover:bg-red-700 transition-colors flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(255,0,0,0.3)]">
                    <Zap className="w-5 h-5" />
                    Buy Now
                  </button>
                </div>
                <button 
                  onClick={() => window.open(`https://wa.me/919876543210?text=I am interested in ${product.name}`, "_blank")}
                  className="w-full border-2 border-green-500 text-green-600 py-4 font-bold tracking-widest uppercase hover:bg-green-500 hover:text-white transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Enquiry
                </button>
              </div>
              
              {/* Product Info */}
              <div className="prose prose-sm text-gray-600 border-t border-gray-200 pt-6">
                <p>100% Authentic Product. Sourced globally from authorized retailers.</p>
                <ul className="mt-4 space-y-2">
                  <li>Free Shipping across India on prepaid orders.</li>
                  <li>Delivery within 3-7 business days.</li>
                  <li>7-day return policy for unused items.</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      {/* Sticky Mobile Purchase Bar */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 p-4 z-40 lg:hidden flex gap-3 shadow-[0_-5px_15px_rgba(0,0,0,0.05)]">
        <button className="flex-1 bg-black text-white py-3 font-bold text-sm tracking-wider uppercase transition-colors flex items-center justify-center gap-2">
          Add to Cart
        </button>
        <button className="flex-1 bg-brand-red text-white py-3 font-bold text-sm tracking-wider uppercase transition-colors flex items-center justify-center gap-2">
          Buy Now
        </button>
      </div>

      <Footer />
      {/* Hide global WhatsApp button here if we want, but keeping it per user request */}
      <WhatsAppButton />
    </>
  );
}
