"use client";

import { motion } from "framer-motion";
import {
  Phone,
  Clock,
  MapPin,
  Star,
} from "lucide-react";
import ContactForm from "./ContactForm";

function SteeringWheelIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-blue-400"
    >
      <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="16" cy="16" r="3" fill="currentColor" />
      <line
        x1="16"
        y1="13"
        x2="16"
        y2="4"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <line
        x1="18.6"
        y1="17.5"
        x2="26.6"
        y2="22.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <line
        x1="13.4"
        y1="17.5"
        x2="5.4"
        y2="22.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

const companyLinks = [
  { label: "About Us", href: "#about" },
  { label: "Our Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const serviceLinks = [
  { label: "Beginner Lessons", href: "#services" },
  { label: "Teen Driver Training", href: "#services" },
  { label: "Adult Driving Lessons", href: "#services" },
  { label: "DMV Test Preparation", href: "#services" },
  { label: "Refresher Lessons", href: "#services" },
  { label: "Nervous Driver Training", href: "#services" },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    if (href === "#") return;
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <footer id="contact" className="bg-[#0A1628] border-t border-white/5">
      {/* Contact section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-teal-400 text-sm font-semibold uppercase tracking-widest mb-3 block">
            Get In Touch
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Book Your Lesson Today
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Ready to get started? Fill out the form below or give us a call.
            We&apos;ll find a time that works perfectly for you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-8"
          >
            <h3 className="text-white font-bold text-lg mb-6">
              Send Us a Message
            </h3>
            <ContactForm />
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-8"
          >
            {/* Direct contact */}
            <div>
              <h3 className="text-white font-bold text-lg mb-5">
                Contact Information
              </h3>
              <div className="space-y-4">
                <a
                  href="tel:6197430353"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 bg-blue-600/20 border border-blue-600/30 rounded-xl flex items-center justify-center group-hover:bg-blue-600/30 transition-colors">
                    <Phone size={20} className="text-blue-400" />
                  </div>
                  <div>
                    <div className="text-gray-400 text-xs uppercase tracking-wide mb-0.5">
                      Phone / Text
                    </div>
                    <div className="text-white font-semibold text-lg group-hover:text-blue-300 transition-colors">
                      (619) 743-0353
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center">
                    <MapPin size={20} className="text-gray-400" />
                  </div>
                  <div>
                    <div className="text-gray-400 text-xs uppercase tracking-wide mb-0.5">
                      Address
                    </div>
                    <div className="text-white font-semibold">
                      11917 Sapota Dr, Lakeside, CA 92040
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Clock size={18} className="text-blue-400" />
                <h4 className="text-white font-bold">Business Hours</h4>
              </div>
              <div className="space-y-2.5">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Monday – Friday</span>
                  <span className="text-white text-sm font-medium">
                    9:00 AM – 5:00 PM
                  </span>
                </div>
                <div className="w-full h-px bg-white/5" />
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Saturday</span>
                  <span className="text-red-400 text-sm font-medium">
                    Closed
                  </span>
                </div>
                <div className="w-full h-px bg-white/5" />
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Sunday</span>
                  <span className="text-red-400 text-sm font-medium">
                    Closed
                  </span>
                </div>
              </div>
            </div>

            {/* Google Maps link */}
            <div>
              <h4 className="text-white font-bold mb-4">Find Us</h4>
              <a
                href="https://maps.google.com/?q=11917+Sapota+Dr,+Lakeside,+CA+92040"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-gray-400 hover:text-teal-400 text-sm transition-colors duration-200"
              >
                <MapPin size={15} />
                11917 Sapota Dr, Lakeside, CA 92040
              </a>
            </div>
          </motion.div>
        </div>

        {/* Footer links grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pt-12 border-t border-white/10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <SteeringWheelIcon />
              <div>
                <span className="text-white font-bold text-base leading-tight block">
                  Driving School
                </span>
                <span className="text-blue-400 font-bold text-base leading-tight block -mt-0.5">
                  Tec
                </span>
              </div>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-4">
              Professional driving instruction for all San Diego County
              residents. Patient, expert, results-focused.
            </p>
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className="text-yellow-400 fill-yellow-400"
                />
              ))}
            </div>
            <p className="text-gray-500 text-xs mt-1">5-Star Rated on Google</p>
          </div>

          {/* Company */}
          <div>
            <h5 className="text-white font-bold text-sm mb-5 uppercase tracking-wide">
              Company
            </h5>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-gray-500 hover:text-white text-sm transition-colors duration-150"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h5 className="text-white font-bold text-sm mb-5 uppercase tracking-wide">
              Services
            </h5>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-gray-500 hover:text-white text-sm transition-colors duration-150 text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Contact */}
          <div>
            <h5 className="text-white font-bold text-sm mb-5 uppercase tracking-wide">
              Quick Contact
            </h5>
            <div className="space-y-3">
              <div>
                <div className="text-gray-500 text-xs mb-0.5">Phone</div>
                <a
                  href="tel:6197430353"
                  className="text-gray-300 hover:text-white text-sm transition-colors"
                >
                  (619) 743-0353
                </a>
              </div>
              <div>
                <div className="text-gray-500 text-xs mb-0.5">Address</div>
                <span className="text-gray-300 text-sm">
                  11917 Sapota Dr<br />Lakeside, CA 92040
                </span>
              </div>
              <div>
                <div className="text-gray-500 text-xs mb-0.5">Hours</div>
                <span className="text-gray-300 text-sm">
                  Mon–Fri 9AM–5PM
                  <br />
                  Sat–Sun Closed
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm text-center sm:text-left">
            &copy; 2024 Driving School Tec. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <button className="text-gray-600 hover:text-gray-400 text-sm transition-colors">
              Privacy Policy
            </button>
            <button className="text-gray-600 hover:text-gray-400 text-sm transition-colors">
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
