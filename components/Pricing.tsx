"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Zap } from "lucide-react";

const plans = [
  {
    name: "Single Lesson",
    price: "$80",
    priceNote: "per lesson",
    description: "Perfect for trying us out or scheduling around your availability.",
    popular: false,
    features: [
      "1-hour lesson",
      "Flexible scheduling",
      "All skill levels welcome",
      "Pickup & dropoff included",
      "Dual-brake equipped vehicle",
    ],
    cta: "Get Started",
    accent: "border-gray-200",
  },
  {
    name: "3-Lesson Package",
    price: "$220",
    priceNote: "save $20",
    description: "A structured start to build essential skills and consistency.",
    popular: false,
    features: [
      "3 one-hour lessons",
      "Save $20 vs single lessons",
      "Structured progression plan",
      "Progress tracking",
      "Route planning included",
      "Flexible scheduling",
    ],
    cta: "Get Started",
    accent: "border-gray-200",
  },
  {
    name: "5-Lesson Package",
    price: "$350",
    priceNote: "save $50",
    description: "Our most comprehensive training program — ideal for most students.",
    popular: true,
    features: [
      "5 one-hour lessons",
      "Save $50 vs single lessons",
      "Full DMV test prep included",
      "Comprehensive skill building",
      "Priority scheduling",
      "Progress reports",
      "Test-day pickup available",
    ],
    cta: "Get Started",
    accent: "border-blue-600",
  },
  {
    name: "DMV Test Prep",
    price: "$150",
    priceNote: "focused session",
    description: "Already know how to drive? Let us sharpen your skills for the DMV test.",
    popular: false,
    features: [
      "2-hour focused session",
      "DMV route practice",
      "Test day vehicle pickup",
      "Confidence coaching",
      "All test maneuvers covered",
    ],
    cta: "Get Started",
    accent: "border-gray-200",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Pricing() {
  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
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
            Pricing
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0A1628] mb-5">
            Simple, Transparent Pricing
          </h2>
          <div className="section-line mx-auto mb-6" />
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            No hidden fees, no surprises. Every package includes pickup &amp;
            dropoff, a dual-brake vehicle, and our commitment to helping you succeed.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={cardVariants}
              className={`relative rounded-2xl border-2 p-7 transition-all duration-300 hover:-translate-y-1 ${
                plan.popular
                  ? "bg-[#0F2044] text-white border-blue-600 shadow-2xl shadow-blue-900/30 scale-[1.02]"
                  : "bg-white text-gray-900 border-gray-200 shadow-sm hover:shadow-lg"
              }`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-blue-500 to-teal-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                    <Zap size={12} />
                    MOST POPULAR
                  </span>
                </div>
              )}

              {/* Plan header */}
              <div className="mb-6">
                <h3
                  className={`text-lg font-bold mb-1 ${
                    plan.popular ? "text-white" : "text-[#0A1628]"
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`text-sm leading-relaxed mb-5 ${
                    plan.popular ? "text-blue-200" : "text-gray-500"
                  }`}
                >
                  {plan.description}
                </p>
                <div className="flex items-end gap-2">
                  <span
                    className={`text-4xl font-bold ${
                      plan.popular ? "text-white" : "text-[#0A1628]"
                    }`}
                  >
                    {plan.price}
                  </span>
                  <span
                    className={`text-sm mb-1.5 ${
                      plan.popular ? "text-blue-200" : "text-gray-400"
                    }`}
                  >
                    {plan.priceNote}
                  </span>
                </div>
              </div>

              {/* Divider */}
              <div
                className={`w-full h-px mb-6 ${
                  plan.popular ? "bg-white/20" : "bg-gray-100"
                }`}
              />

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <CheckCircle2
                      size={16}
                      className={`flex-shrink-0 ${
                        plan.popular ? "text-teal-400" : "text-teal-600"
                      }`}
                    />
                    <span
                      className={`text-sm ${
                        plan.popular ? "text-blue-100" : "text-gray-600"
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                onClick={scrollToContact}
                className={`w-full py-3 rounded-full font-semibold text-sm transition-all duration-200 ${
                  plan.popular
                    ? "bg-white text-[#0F2044] hover:bg-blue-50 shadow-lg"
                    : "bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-600/20"
                }`}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center text-sm text-gray-400 mt-10"
        >
          Starting prices listed. Final pricing depends on your location within San Diego County.{" "}
          <button
            onClick={scrollToContact}
            className="text-blue-600 hover:underline font-medium"
          >
            Contact us for a custom quote.
          </button>
        </motion.p>
      </div>
    </section>
  );
}
