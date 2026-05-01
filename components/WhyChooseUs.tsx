"use client";

import { motion } from "framer-motion";
import {
  Shield,
  MapPin,
  Calendar,
  Smile,
  BookOpen,
  Trophy,
} from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "Patient & Professional Instruction",
    description:
      "Our instructor maintains a calm, supportive approach that builds genuine confidence — not just compliance.",
  },
  {
    icon: MapPin,
    title: "Local San Diego Roads Expertise",
    description:
      "Deep familiarity with every neighborhood, intersection, and DMV route across San Diego County.",
  },
  {
    icon: Calendar,
    title: "Flexible Scheduling",
    description:
      "Morning, afternoon, evening, or weekend sessions — we work around your busy life, not the other way around.",
  },
  {
    icon: Smile,
    title: "Calm Learning Environment",
    description:
      "No pressure, no judgment. We meet you exactly where you are and celebrate every milestone.",
  },
  {
    icon: BookOpen,
    title: "Modern Teaching Methods",
    description:
      "Evidence-based instruction techniques proven to build lasting safe-driving habits and real-world confidence.",
  },
  {
    icon: Trophy,
    title: "High Pass Rate Focus",
    description:
      "Our 98% first-attempt pass rate speaks for itself. We prepare you for the test — and for a lifetime of safe driving.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function WhyChooseUs() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0F2044] relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 dot-pattern opacity-30" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-600/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-teal-400 text-sm font-semibold uppercase tracking-widest mb-3 block">
            Our Difference
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-5">
            Why Students Choose{" "}
            <span className="text-gradient">Driving School Tec</span>
          </h2>
          <div className="section-line mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            We don&apos;t just teach you to pass a test — we build drivers who
            are confident, safe, and ready for the real world.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {reasons.map((reason) => (
            <motion.div
              key={reason.title}
              variants={itemVariants}
              className="group glass-card rounded-2xl p-7 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center mb-5 group-hover:bg-teal-500/30 transition-colors duration-300">
                <reason.icon size={22} className="text-teal-400" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                {reason.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
