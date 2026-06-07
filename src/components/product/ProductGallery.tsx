"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Thumbs } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import { motion } from "framer-motion";

interface ProductGalleryProps {
  images: string[];
}

export function ProductGallery({ images }: ProductGalleryProps) {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);

  return (
    <div className="w-full flex flex-col-reverse md:flex-row gap-4">
      {/* Thumbnails */}
      <div className="md:w-24 h-24 md:h-[500px] w-full">
        <Swiper
          onSwiper={setThumbsSwiper}
          direction="horizontal"
          breakpoints={{
            768: { direction: "vertical" }
          }}
          spaceBetween={10}
          slidesPerView={4}
          freeMode={true}
          watchSlidesProgress={true}
          modules={[FreeMode, Navigation, Thumbs]}
          className="h-full w-full gallery-thumbs"
        >
          {images.map((img, index) => (
            <SwiperSlide key={index} className="cursor-pointer opacity-50 transition-opacity">
              <div className="w-full h-full bg-gray-100 rounded-md overflow-hidden">
                <img src={img} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Main Image */}
      <div className="flex-1 h-[400px] md:h-[500px] bg-gray-100 rounded-md overflow-hidden group">
        <Swiper
          spaceBetween={10}
          navigation={true}
          thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
          modules={[FreeMode, Navigation, Thumbs]}
          className="h-full w-full"
        >
          {images.map((img, index) => (
            <SwiperSlide key={index}>
              <motion.div 
                className="w-full h-full flex items-center justify-center cursor-zoom-in"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <img src={img} alt={`Product Image ${index + 1}`} className="w-full h-full object-cover" />
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      
      <style jsx global>{`
        .gallery-thumbs .swiper-slide-thumb-active {
          opacity: 1;
          border: 2px solid #FF0000;
        }
      `}</style>
    </div>
  );
}
