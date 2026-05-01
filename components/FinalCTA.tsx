"use client";

import { motion } from "framer-motion";
import { Phone, CalendarDays, ArrowRight } from "lucide-react";

export default function FinalCTA() {
  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A1628] via-[#1a3a6b] to-[#0d9488]" />

      {/* Pattern overlay */}
      <div className="absolute inset-0 dot-pattern opacity-20" />

      {/* Decorative orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-teal-500/20 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Badge */}
          <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/80 text-sm font-semibold px-4 py-2 rounded-full mb-8 backdrop-blur-sm">
            <CalendarDays size={14} />
            Flexible Scheduling Available Now
          </span>

          {/* Main heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Ready to Start Driving{" "}
            <span className="text-teal-400">with Confidence?</span>
          </h2>

          {/* Subtext */}
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-10 leading-relaxed">
            Join hundreds of San Diego County drivers who learned with Driving
            School Tec. Book your first lesson today — we make the process easy,
            flexible, and stress-free.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button
              onClick={scrollToContact}
              className="group flex items-center gap-2 bg-white text-[#0A1628] hover:bg-blue-50 px-8 py-4 rounded-full text-base font-bold transition-all duration-200 hover:-translate-y-1 shadow-xl w-full sm:w-auto min-w-[200px] justify-center"
            >
              Book Now
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform duration-200"
              />
            </button>
            <a
              href="tel:6197430353"
              className="flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-[#0A1628] px-8 py-4 rounded-full text-base font-bold transition-all duration-200 hover:-translate-y-1 w-full sm:w-auto min-w-[200px] justify-center"
            >
              <Phone size={18} />
              Call Today
            </a>
          </div>

          {/* Phone number prominent display */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-8 py-5"
          >
            <div className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center">
              <Phone size={22} className="text-white" />
            </div>
            <div className="text-center sm:text-left">
              <div className="text-white/70 text-sm font-medium mb-0.5">
                Call or text us anytime
              </div>
              <a
                href="tel:6197430353"
                className="text-white text-3xl font-bold tracking-wide hover:text-teal-300 transition-colors"
              >
                (619) 743-0353
              </a>
            </div>
          </motion.div>

          {/* Trust note */}
          <p className="text-white/50 text-sm mt-8">
            Mon–Fri 9AM–5PM &nbsp;·&nbsp; Sat–Sun Closed &nbsp;·&nbsp; Lakeside &amp; All of San Diego County
          </p>
        </motion.div>
      </div>
    </section>
  );
}
