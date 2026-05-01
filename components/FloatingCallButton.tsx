"use client";

import { motion } from "framer-motion";
import { Phone } from "lucide-react";

export default function FloatingCallButton() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.5, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-6 right-6 z-50 md:hidden"
    >
      <a
        href="tel:6197430353"
        aria-label="Call us now"
        className="group flex items-center gap-2.5 bg-teal-600 hover:bg-teal-500 text-white rounded-full shadow-2xl shadow-teal-600/40 transition-all duration-200 hover:shadow-teal-500/50"
      >
        {/* Ripple effect */}
        <span className="absolute inset-0 rounded-full bg-teal-400 animate-ping opacity-30 pointer-events-none" />

        <div className="flex items-center gap-2.5 px-5 py-3.5 relative z-10">
          <motion.div
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{
              duration: 0.6,
              repeat: Infinity,
              repeatDelay: 3,
              ease: "easeInOut",
            }}
          >
            <Phone size={20} className="flex-shrink-0" />
          </motion.div>
          <span className="font-bold text-sm whitespace-nowrap">Call Now</span>
        </div>
      </a>
    </motion.div>
  );
}
