"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";

interface FormData {
  name: string;
  phone: string;
  email: string;
  message: string;
  preferredTime: string;
}

const initialForm: FormData = {
  name: "",
  phone: "",
  email: "",
  message: "",
  preferredTime: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setLoading(false);
    setSubmitted(true);
    setForm(initialForm);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center text-center py-12 px-6"
      >
        <div className="w-16 h-16 bg-teal-500/20 rounded-full flex items-center justify-center mb-4">
          <CheckCircle2 size={32} className="text-teal-400" />
        </div>
        <h3 className="text-white text-xl font-bold mb-2">
          Message Sent!
        </h3>
        <p className="text-gray-400 text-sm mb-6">
          Thank you for reaching out. We&apos;ll get back to you within a few hours.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-gray-400 text-xs font-medium mb-1.5 uppercase tracking-wide">
            Full Name *
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Your full name"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition-all duration-200"
          />
        </div>
        <div>
          <label className="block text-gray-400 text-xs font-medium mb-1.5 uppercase tracking-wide">
            Phone Number *
          </label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            required
            placeholder="(619) 000-0000"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition-all duration-200"
          />
        </div>
      </div>

      <div>
        <label className="block text-gray-400 text-xs font-medium mb-1.5 uppercase tracking-wide">
          Email Address *
        </label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
          placeholder="your@email.com"
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition-all duration-200"
        />
      </div>

      <div>
        <label className="block text-gray-400 text-xs font-medium mb-1.5 uppercase tracking-wide">
          Preferred Time
        </label>
        <select
          name="preferredTime"
          value={form.preferredTime}
          onChange={handleChange}
          className="w-full bg-[#0A1628] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition-all duration-200 appearance-none"
        >
          <option value="" className="text-gray-500">
            Select a preferred time
          </option>
          <option value="morning">Morning (7AM – 12PM)</option>
          <option value="afternoon">Afternoon (12PM – 5PM)</option>
          <option value="evening">Evening (5PM – 7PM)</option>
          <option value="weekend">Weekends Only</option>
          <option value="flexible">Flexible / Any Time</option>
        </select>
      </div>

      <div>
        <label className="block text-gray-400 text-xs font-medium mb-1.5 uppercase tracking-wide">
          Message
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={3}
          placeholder="Tell us about your needs (beginner, refresher, DMV prep, etc.)"
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition-all duration-200 resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-blue-600/20"
      >
        {loading ? (
          <>
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send size={16} />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}
