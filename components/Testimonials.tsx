"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah M.",
    role: "Teen Driver",
    initial: "S",
    color: "from-blue-500 to-blue-600",
    text: "I was so nervous about driving but my instructor was incredibly patient. He never made me feel rushed or judged. Passed my DMV test first try! I honestly couldn't have done it without Driving School Tec. Highly recommend to every teen.",
    rating: 5,
  },
  {
    name: "Carlos R.",
    role: "Adult Learner",
    initial: "C",
    color: "from-teal-500 to-teal-600",
    text: "I'm in my 30s and finally decided to get my license. Most instructors I looked at seemed focused on teenagers, but Driving School Tec made me feel totally welcome. The instructor was calm, never judged me, and made the whole process easy. Best decision I made.",
    rating: 5,
  },
  {
    name: "Jennifer T.",
    role: "Parent of Teen Driver",
    initial: "J",
    color: "from-purple-500 to-purple-600",
    text: "My daughter took lessons here before her road test. The preparation was incredibly thorough and professional. The instructor taught her not just to pass the test, but to actually be a safe driver. She passed with flying colors and I feel so much better knowing she's well-prepared.",
    rating: 5,
  },
  {
    name: "Mike D.",
    role: "Refresher Course",
    initial: "M",
    color: "from-orange-500 to-orange-600",
    text: "Hadn't driven in 5 years after moving abroad. Took a refresher course and felt completely confident again after just 3 lessons. The instructor was great at identifying exactly what I needed to work on and we focused our time perfectly. Great experience all around.",
    rating: 5,
  },
  {
    name: "Priya S.",
    role: "Nervous Driver",
    initial: "P",
    color: "from-rose-500 to-rose-600",
    text: "I have driving anxiety and tried two other instructors before finding this one. The difference was night and day. He never once raised his voice or made me feel bad about my mistakes. Slowly but surely I gained real confidence. I now drive to work every day. Life-changing!",
    rating: 5,
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, next]);

  const getVisibleIndices = () => {
    const indices = [];
    for (let i = -1; i <= 1; i++) {
      indices.push(
        (current + i + testimonials.length) % testimonials.length
      );
    }
    return indices;
  };

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -300 : 300,
      opacity: 0,
    }),
  };

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-teal-600 text-sm font-semibold uppercase tracking-widest mb-3 block">
            Student Reviews
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0A1628] mb-5">
            What Our Students Are Saying
          </h2>
          <div className="section-line mx-auto mb-6" />
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Real stories from real students across San Diego County.
          </p>
        </motion.div>

        {/* Desktop: 3 cards */}
        <div className="hidden lg:grid grid-cols-3 gap-6 mb-10">
          {getVisibleIndices().map((idx, position) => {
            const t = testimonials[idx];
            const isCenter = position === 1;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: position * 0.1 }}
                className={`bg-white rounded-2xl p-7 border transition-all duration-300 ${
                  isCenter
                    ? "border-blue-200 shadow-xl scale-105 -translate-y-2"
                    : "border-gray-100 shadow-sm opacity-80"
                }`}
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-lg`}
                    >
                      {t.initial}
                    </div>
                    <div>
                      <div className="font-bold text-[#0A1628]">{t.name}</div>
                      <div className="text-gray-500 text-xs">{t.role}</div>
                    </div>
                  </div>
                  <Quote size={28} className="text-blue-100" />
                </div>
                <StarRating count={t.rating} />
                <p className="text-gray-600 text-sm leading-relaxed mt-4">
                  &ldquo;{t.text}&rdquo;
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile: Single card carousel */}
        <div className="lg:hidden relative overflow-hidden mb-8">
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="bg-white rounded-2xl p-7 border border-gray-100 shadow-lg"
              onMouseEnter={() => setIsAutoPlaying(false)}
              onMouseLeave={() => setIsAutoPlaying(true)}
            >
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonials[current].color} flex items-center justify-center text-white font-bold text-lg`}
                  >
                    {testimonials[current].initial}
                  </div>
                  <div>
                    <div className="font-bold text-[#0A1628]">
                      {testimonials[current].name}
                    </div>
                    <div className="text-gray-500 text-xs">
                      {testimonials[current].role}
                    </div>
                  </div>
                </div>
                <Quote size={28} className="text-blue-100" />
              </div>
              <StarRating count={testimonials[current].rating} />
              <p className="text-gray-600 text-sm leading-relaxed mt-4">
                &ldquo;{testimonials[current].text}&rdquo;
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-6">
          <button
            onClick={() => {
              setIsAutoPlaying(false);
              prev();
            }}
            className="w-10 h-10 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-500 hover:border-blue-500 hover:text-blue-600 transition-all duration-200"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setIsAutoPlaying(false);
                  setDirection(idx > current ? 1 : -1);
                  setCurrent(idx);
                }}
                className={`transition-all duration-300 rounded-full ${
                  idx === current
                    ? "w-8 h-2.5 bg-blue-600"
                    : "w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => {
              setIsAutoPlaying(false);
              next();
            }}
            className="w-10 h-10 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-500 hover:border-blue-500 hover:text-blue-600 transition-all duration-200"
            aria-label="Next testimonial"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
