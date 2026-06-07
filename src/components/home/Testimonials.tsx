"use client";

import { mockData } from "@/data/mock";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

export function Testimonials() {
  return (
    <section className="py-24 bg-brand-gray border-b border-[#222]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tighter">
            Customer <span className="text-brand-red">Reviews</span>
          </h2>
          <p className="text-brand-muted mt-4 text-sm md:text-base">Don't just take our word for it.</p>
        </motion.div>

        <div className="relative">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true, dynamicBullets: true }}
            className="pb-16 test-swiper"
          >
            {mockData.testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <div className="bg-black border border-[#222] p-8 rounded-lg h-full flex flex-col">
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < testimonial.rating ? "text-brand-red fill-brand-red" : "text-gray-700"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-gray-300 italic mb-8 flex-1">"{testimonial.comment}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#222] rounded-full flex items-center justify-center text-white font-bold text-xl">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-white tracking-wider uppercase text-sm">
                        {testimonial.name}
                      </p>
                      <p className="text-xs text-brand-muted">Verified Buyer</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
      
      <style jsx global>{`
        .test-swiper .swiper-pagination-bullet {
          background-color: white;
          opacity: 0.3;
        }
        .test-swiper .swiper-pagination-bullet-active {
          background-color: #FF0000;
          opacity: 1;
        }
      `}</style>
    </section>
  );
}
