"use client";

import { motion } from "framer-motion";
import { Users, TrendingUp, Clock, MapPin } from "lucide-react";

const stats = [
  { icon: Users, value: "500+", label: "Students Trained" },
  { icon: TrendingUp, value: "98%", label: "Pass Rate" },
  { icon: Clock, value: "10+", label: "Years Experience" },
  { icon: MapPin, value: "All SD County", label: "Area Served" },
];

export default function TrustBar() {
  return (
    <section className="bg-white border-b border-gray-100 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-wrap justify-center items-center gap-6 sm:gap-10 lg:gap-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                <stat.icon size={18} className="text-blue-600" />
              </div>
              <div>
                <div className="text-xl font-bold text-[#0A1628] leading-tight">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-500 leading-tight">
                  {stat.label}
                </div>
              </div>
              {index < stats.length - 1 && (
                <div className="hidden lg:block w-px h-10 bg-gray-200 ml-6" />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
