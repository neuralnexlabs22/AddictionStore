"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    brand: string;
    originalPrice: number;
    discountedPrice: number;
    images: string[];
    isSale?: boolean;
    isHot?: boolean;
  };
}

export function ProductCard({ product }: ProductCardProps) {
  const discountPercent = Math.round(
    ((product.originalPrice - product.discountedPrice) / product.originalPrice) * 100
  );

  return (
    <div className="flex flex-col group cursor-pointer w-full">
      {/* Image Container (White Box) */}
      <div className="relative bg-white rounded-lg aspect-square p-4 flex items-center justify-center overflow-hidden">
        <Link href={`/product/${product.id}`} className="block w-full h-full relative">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        {/* Sale Badge inside the image box, bottom left */}
        {product.isSale && (
          <div className="absolute bottom-4 left-4 z-10">
            <span className="bg-[#E22A2A] text-white text-xs font-semibold px-4 py-1.5 rounded-full tracking-wide">
              Sale
            </span>
          </div>
        )}
      </div>

      {/* Details Container (Black background) */}
      <div className="pt-4 flex flex-col">
        <Link href={`/product/${product.id}`}>
          <h3 className="text-white font-bold text-sm tracking-wide uppercase mb-2 line-clamp-2 leading-snug">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-2">
          {product.originalPrice > product.discountedPrice && (
            <span className="text-gray-500 text-xs line-through tracking-wider">
              Rs. {product.originalPrice.toLocaleString('en-IN')}.00
            </span>
          )}
          <span className="text-white font-bold text-sm tracking-wider">
            Rs. {product.discountedPrice.toLocaleString('en-IN')}.00
          </span>
        </div>
      </div>
    </div>
  );
}
