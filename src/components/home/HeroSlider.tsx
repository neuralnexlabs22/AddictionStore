"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";

const slides = [
  // Separate Sky Image for the Store Name section
  { img: "https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?auto=format&fit=crop&q=80&w=2000", showText: true },
  // Exact extracted frames for the rest
  { img: "/hero-frames/slide-1.jpg", showText: false }, // The shoe on the moon
  { img: "/hero-frames/slide-3.jpg", showText: false }  // The landing/other section
];

export function HeroSlider() {
  return (
    <div className="relative w-full h-[70vh] md:h-[85vh] bg-black overflow-hidden">
      {/* Background Media - Image Sliding Animation */}
      <div className="absolute inset-0 w-full h-full">
        <Swiper
          modules={[Autoplay, EffectFade]}
          effect="fade"
          speed={1500}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop={true}
          className="w-full h-full"
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={index} className="relative">
              <div className="w-full h-full bg-black relative">
                {/* Applied filters to fix the dullness of the extracted video frames */}
                <img 
                  src={slide.img} 
                  alt={`Slide ${index + 1}`} 
                  className="w-full h-full object-cover opacity-90 brightness-110 contrast-125 saturate-150"
                />
                
                {/* Conditionally render the Hero Content Overlay ONLY for the first slide (Sky) */}
                {slide.showText && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center z-20 pointer-events-none">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="flex flex-col items-center pointer-events-auto"
                    >
                      <h1 className="flex items-baseline flex-wrap justify-center font-black text-6xl sm:text-7xl md:text-8xl lg:text-[10rem] tracking-tighter leading-none drop-shadow-2xl">
                        <span className="text-black">Addiction</span>
                        <span className="text-brand-red">Store</span>
                      </h1>
                      <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                        className="text-sm sm:text-base md:text-xl lg:text-2xl tracking-[0.1em] text-black font-extrabold uppercase mt-2 md:mt-4 drop-shadow-lg"
                      >
                        PREMIUM | <span className="text-brand-red">UNISEX</span> | MULTIBRAND
                      </motion.p>
                    </motion.div>
                  </div>
                )}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
