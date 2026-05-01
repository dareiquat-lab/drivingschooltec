"use client";

import { motion } from "framer-motion";
import { Phone, CalendarDays, ShieldCheck, Star, Clock, MapPin } from "lucide-react";

const trustBadges = [
  { icon: ShieldCheck, label: "Licensed Instructor" },
  { icon: Clock, label: "Flexible Scheduling" },
  { icon: CalendarDays, label: "DMV Test Prep" },
  { icon: Star, label: "5-Star Service" },
];

// Animated orb component
function GradientOrb({
  className,
  delay = 0,
}: {
  className: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl opacity-20 pointer-events-none ${className}`}
      animate={{
        scale: [1, 1.2, 1],
        opacity: [0.15, 0.25, 0.15],
        x: [0, 20, 0],
        y: [0, -20, 0],
      }}
      transition={{
        duration: 8,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

// Floating particles
function Particles() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 10 + 8,
    delay: Math.random() * 5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-blue-400"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0A1628]">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A1628] via-[#0F2044] to-[#1a3a6b]" />

      {/* Hero pattern overlay */}
      <div className="absolute inset-0 hero-pattern opacity-50" />

      {/* Gradient orbs */}
      <GradientOrb className="w-96 h-96 bg-blue-600 top-1/4 left-1/4" delay={0} />
      <GradientOrb className="w-80 h-80 bg-teal-500 bottom-1/3 right-1/4" delay={3} />
      <GradientOrb className="w-64 h-64 bg-blue-400 top-1/3 right-1/3" delay={6} />

      {/* Particles */}
      <Particles />

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0A1628] to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Pre-heading badge */}
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 bg-blue-600/20 border border-blue-500/30 text-blue-300 text-sm font-semibold px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
              <MapPin size={14} />
              Serving All of San Diego County
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white max-w-5xl leading-tight mb-6"
          >
            Learn to Drive with{" "}
            <span className="relative">
              <span className="text-gradient">Confidence</span>
            </span>{" "}
            in San Diego County
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Professional driving instruction for teens, adults, first-time
            drivers, nervous drivers, and DMV test preparation — with patience,
            expertise, and care.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-4 mb-14"
          >
            <button
              onClick={scrollToContact}
              className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full text-base font-semibold transition-all duration-200 shadow-xl shadow-blue-600/30 hover:shadow-blue-500/40 hover:-translate-y-1 w-full sm:w-auto min-w-[200px]"
            >
              Book a Lesson
            </button>
            <a
              href="tel:6197430353"
              className="flex items-center justify-center gap-2 border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-full text-base font-semibold transition-all duration-200 hover:-translate-y-1 w-full sm:w-auto min-w-[200px]"
            >
              <Phone size={18} />
              Call Now
            </a>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center items-center gap-4 sm:gap-8"
          >
            {trustBadges.map((badge, index) => (
              <div
                key={badge.label}
                className="flex items-center gap-2 text-gray-300"
              >
                <div className="w-8 h-8 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center">
                  <badge.icon size={15} className="text-blue-400" />
                </div>
                <span className="text-sm font-medium">{badge.label}</span>
                {index < trustBadges.length - 1 && (
                  <span className="hidden sm:block text-gray-600 ml-4">|</span>
                )}
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
        >
          <div className="w-1 h-2 bg-white/60 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
