"use client";

import { motion } from "framer-motion";
import {
  Car,
  GraduationCap,
  User,
  ClipboardCheck,
  RotateCcw,
  Heart,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Car,
    title: "Beginner Lessons",
    description:
      "Start from zero with patient, step-by-step instruction tailored for complete beginners. We build your skills gradually so you feel confident every step of the way.",
    href: "#contact",
  },
  {
    icon: GraduationCap,
    title: "Teen Driver Training",
    description:
      "Comprehensive teen driver education meeting California DMV requirements. We prepare young drivers with the skills and mindset to stay safe on the road for life.",
    href: "#contact",
  },
  {
    icon: User,
    title: "Adult Driving Lessons",
    description:
      "Never too late to learn. Comfortable, judgment-free lessons for adults of any age who want to gain independence and confidence behind the wheel.",
    href: "#contact",
  },
  {
    icon: ClipboardCheck,
    title: "DMV Road Test Prep",
    description:
      "Practice the exact routes and skills tested at your local San Diego DMV office. We cover every maneuver, checklist item, and common error to maximize your pass chance.",
    href: "#contact",
  },
  {
    icon: RotateCcw,
    title: "Refresher Lessons",
    description:
      "Rebuild confidence and sharpen skills if you haven't driven in a while. Our refresher program gets you back to road-ready quickly with targeted, efficient sessions.",
    href: "#contact",
  },
  {
    icon: Heart,
    title: "Nervous Driver Training",
    description:
      "Specialized calm, patient instruction for anxious or nervous drivers. We create a safe, pressure-free space so you can overcome your fears and drive freely.",
    href: "#contact",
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

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

function ServiceCard({
  service,
}: {
  service: (typeof services)[0];
}) {
  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      className="group bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
    >
      <div className="w-14 h-14 rounded-xl bg-teal-50 flex items-center justify-center mb-5 group-hover:bg-teal-600 transition-colors duration-300">
        <service.icon
          size={26}
          className="text-teal-600 group-hover:text-white transition-colors duration-300"
        />
      </div>
      <h3 className="text-xl font-bold text-[#0A1628] mb-3 group-hover:text-blue-700 transition-colors duration-200">
        {service.title}
      </h3>
      <p className="text-gray-500 text-sm leading-relaxed mb-5">
        {service.description}
      </p>
      <button
        onClick={scrollToContact}
        className="flex items-center gap-1.5 text-blue-600 text-sm font-semibold hover:gap-3 transition-all duration-200 group/link"
      >
        Learn More
        <ArrowRight
          size={15}
          className="group-hover/link:translate-x-1 transition-transform duration-200"
        />
      </button>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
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
            What We Offer
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0A1628] mb-5">
            Our Driving Services
          </h2>
          <div className="section-line mx-auto mb-6" />
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            From your very first lesson to acing your DMV road test — we have a
            program perfectly suited to your needs and experience level.
          </p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
