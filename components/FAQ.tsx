"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "Do you teach complete beginners?",
    answer:
      "Absolutely! We specialize in teaching people with zero driving experience. Our beginner program starts from the very basics — understanding the vehicle, controls, and mirrors — and progressively builds your confidence and skills at a pace that works for you. No prior experience is needed whatsoever.",
  },
  {
    question: "Do you offer DMV test preparation?",
    answer:
      "Yes, and it's one of our most popular services. Our DMV prep package is designed around the exact routes, maneuvers, and evaluation criteria used at San Diego County DMV offices. We cover everything from parallel parking and three-point turns to merging, lane changes, and speed control — so you walk into your test day ready and confident.",
  },
  {
    question: "What areas of San Diego County do you serve?",
    answer:
      "We serve all of San Diego County, including the City of San Diego, Chula Vista, El Cajon, Santee, La Mesa, National City, Spring Valley, Lemon Grove, Lakeside, Poway, and all surrounding communities. Pickup and dropoff from your home, school, or workplace is included.",
  },
  {
    question: "Can adults learn to drive with you?",
    answer:
      "Yes! We welcome adult learners of all ages, and we have many students in their 20s, 30s, 40s, and beyond. Our lessons are completely judgment-free. Many adults feel self-conscious learning to drive later in life, but there is absolutely no pressure here. We meet you where you are and focus on what you need.",
  },
  {
    question: "How do I book a lesson?",
    answer:
      "Booking is easy. You can call or text us directly at (619) 743-0353, or fill out the contact form on this page. We typically respond within a few hours and will find a time that works for your schedule.",
  },
  {
    question: "What type of car is used for lessons?",
    answer:
      "Lessons are conducted in a modern, well-maintained vehicle equipped with dual brakes on both the driver and instructor sides. This dual-brake system ensures maximum safety — if necessary, the instructor can bring the vehicle to a stop at any time. The car is clean, comfortable, and regularly maintained.",
  },
  {
    question: "Do you accommodate nervous or anxious drivers?",
    answer:
      "Yes, and this is one of our specialties. We have worked with many students who have driving anxiety, phobia, or past traumatic experiences behind the wheel. Our approach is extremely patient, calm, and non-pressuring. We go at your pace, never push you beyond your comfort zone, and help you build confidence gradually and sustainably.",
  },
  {
    question: "How long does each lesson last?",
    answer:
      "Standard lessons are 1 hour, which is the ideal length for retaining information and avoiding fatigue. Extended 2-hour sessions are available for students who want to accelerate their progress or for our DMV Test Prep package. All lesson times are flexible and can be adjusted based on your needs and energy levels.",
  },
];

function FAQItem({ faq, index }: { faq: (typeof faqs)[0]; index: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-gray-50 transition-colors duration-150 group"
        aria-expanded={isOpen}
      >
        <span className="text-[#0A1628] font-semibold text-base pr-4 group-hover:text-blue-700 transition-colors">
          {faq.question}
        </span>
        <div
          className={`flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
            isOpen
              ? "bg-blue-600 border-blue-600 text-white"
              : "border-gray-300 text-gray-400 group-hover:border-blue-400 group-hover:text-blue-500"
          }`}
        >
          {isOpen ? <Minus size={14} /> : <Plus size={14} />}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pt-1">
              <div className="w-full h-px bg-gray-100 mb-4" />
              <p className="text-gray-600 leading-relaxed text-sm">
                {faq.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-teal-600 text-sm font-semibold uppercase tracking-widest mb-3 block">
            FAQ
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0A1628] mb-5">
            Frequently Asked Questions
          </h2>
          <div className="section-line mx-auto mb-6" />
          <p className="text-gray-500 text-lg">
            Have a question not listed here? Don&apos;t hesitate to call or
            email us directly.
          </p>
        </motion.div>

        {/* FAQ List */}
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <FAQItem key={faq.question} faq={faq} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12 p-8 bg-blue-50 rounded-2xl border border-blue-100"
        >
          <p className="text-[#0A1628] font-semibold mb-3 text-lg">
            Still have questions?
          </p>
          <p className="text-gray-600 mb-6 text-sm">
            We&apos;re happy to answer any question you have. Reach out and
            we&apos;ll get back to you promptly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:6197430353"
              className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-full font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 shadow-md shadow-blue-600/20"
            >
              Call (619) 743-0353
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
