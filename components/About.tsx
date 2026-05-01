"use client";

import { motion } from "framer-motion";
import { Users, Clock, TrendingUp, Star, CheckCircle2, Quote } from "lucide-react";

const stats = [
  { icon: Users, value: "500+", label: "Students Trained" },
  { icon: Clock, value: "10+", label: "Years Experience" },
  { icon: TrendingUp, value: "98%", label: "Pass Rate" },
  { icon: Star, value: "5-Star", label: "Rating" },
];

const highlights = [
  "Licensed & insured California driving instructor",
  "Dual-brake equipped training vehicle",
  "Pickup & dropoff included",
  "Personalized lesson plans",
];

export default function About() {
  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-teal-600 text-sm font-semibold uppercase tracking-widest mb-3 block">
              About Us
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0A1628] mb-6 leading-tight">
              Trusted Driving Instruction in San Diego County
            </h2>
            <div className="section-line mb-8" />

            <div className="space-y-5 mb-8">
              <p className="text-gray-600 leading-relaxed">
                For over a decade, Driving School Tec has been helping San Diego
                County residents gain the confidence and skills to drive safely.
                Our instructor brings patience, professionalism, and deep local
                road knowledge to every single lesson.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Whether you&apos;re a nervous first-timer, a teen preparing for
                your license, or an adult looking to refresh your skills — we
                meet you exactly where you are. We cover all areas of San Diego
                County and schedule lessons around your availability, not ours.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our approach is calm, encouraging, and results-focused. We
                celebrate your progress every step of the way and prepare you
                thoroughly for your DMV road test — and for a lifetime of safe,
                confident driving.
              </p>
            </div>

            {/* Highlights checklist */}
            <ul className="space-y-2.5 mb-8">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-teal-600 flex-shrink-0" />
                  <span className="text-gray-700 font-medium text-sm">{item}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={scrollToContact}
              className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full font-semibold transition-all duration-200 shadow-lg shadow-blue-600/20 hover:shadow-blue-500/30 hover:-translate-y-0.5"
            >
              Book Your First Lesson
            </button>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-12 pt-10 border-t border-gray-100">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center sm:text-left">
                  <div className="text-2xl font-bold text-[#0A1628] mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Visual card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Main visual card */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#0F2044] to-[#1a3a6b] p-10 shadow-2xl">
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-teal-500/20 rounded-full blur-3xl" />

              {/* Content */}
              <div className="relative z-10">
                <Quote size={40} className="text-blue-400/50 mb-6" />
                <blockquote className="text-white text-xl font-medium leading-relaxed mb-8">
                  &ldquo;I genuinely care about every student who sits in that
                  passenger seat. My goal isn&apos;t just to help you pass a
                  test — it&apos;s to give you the skills and confidence to
                  drive safely for the rest of your life.&rdquo;
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center font-bold text-white text-xl">
                    DT
                  </div>
                  <div>
                    <div className="text-white font-bold">
                      Your Driving Instructor
                    </div>
                    <div className="text-blue-300 text-sm">
                      Driving School Tec — San Diego County
                    </div>
                    <div className="flex gap-0.5 mt-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={13}
                          className="text-yellow-400 fill-yellow-400"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-5 -right-5 bg-white rounded-2xl shadow-xl p-4 border border-gray-100"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <TrendingUp size={18} className="text-green-600" />
                </div>
                <div>
                  <div className="font-bold text-[#0A1628] text-lg leading-none">
                    98%
                  </div>
                  <div className="text-gray-500 text-xs mt-0.5">Pass Rate</div>
                </div>
              </div>
            </motion.div>

            {/* Second floating badge */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-xl p-4 border border-gray-100"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Users size={18} className="text-blue-600" />
                </div>
                <div>
                  <div className="font-bold text-[#0A1628] text-lg leading-none">
                    500+
                  </div>
                  <div className="text-gray-500 text-xs mt-0.5">
                    Students Trained
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
