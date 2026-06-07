"use client";

import { mockData } from "@/data/mock";
import { motion } from "framer-motion";

export function AnnouncementBar() {
  return (
    <div className="bg-brand-red text-white text-xs font-medium py-2 overflow-hidden whitespace-nowrap relative">
      <motion.div
        className="inline-block"
        animate={{ x: ["0%", "-100%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 20,
        }}
      >
        <div className="flex gap-10 px-4">
          <span className="tracking-wider">
            300/- EXTRA ADVANCE) | Get Extra Off On Prepaid, COD Available
          </span>
          <span className="tracking-wider">
            300/- EXTRA ADVANCE) | Get Extra Off On Prepaid, COD Available
          </span>
          <span className="tracking-wider">
            300/- EXTRA ADVANCE) | Get Extra Off On Prepaid, COD Available
          </span>
        </div>
      </motion.div>
    </div>
  );
}
