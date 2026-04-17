"use client";
import { motion } from "framer-motion";
import { Shield, Heart, TrendingUp, Star, Clock, Users } from "lucide-react";

const cards = [
  {
    icon: Shield,
    title: "Discipline First",
    subtitle: "Strong habits build strong lives",
    description:
      "We instill discipline from day one. Time management, respect, and responsibility are not taught — they are lived every day at Mayur.",
    color: "#2563EB",
    bg: "from-blue-50 to-blue-100",
    border: "border-blue-100",
    hover: "hover:border-blue-300",
  },
  {
    icon: Heart,
    title: "Character Matters",
    subtitle: "Values define true success",
    description:
      "Academic marks fade, but character lasts forever. We shape students who are honest, empathetic, and ready to serve society.",
    color: "#22C55E",
    bg: "from-green-50 to-green-100",
    border: "border-green-100",
    hover: "hover:border-green-300",
    featured: true,
  },
  {
    icon: TrendingUp,
    title: "Daily Progress",
    subtitle: "Every student improves, every day",
    description:
      "No child is left behind. We track individual growth and ensure every student moves forward — academically and personally.",
    color: "#8B5CF6",
    bg: "from-violet-50 to-violet-100",
    border: "border-violet-100",
    hover: "hover:border-violet-300",
  },
];

const features = [
  { icon: Star, text: "Individual attention for every student" },
  { icon: Clock, text: "Structured daily routine & study hours" },
  { icon: Users, text: "Expert teachers with proven track record" },
  { icon: Shield, text: "Safe, disciplined campus environment" },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-[#2563EB] font-semibold text-sm tracking-wider uppercase mb-2">
            Why Mayur School?
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0F172A] mb-4">
            What Makes Us Different
          </h2>
          <p className="text-[#64748B] max-w-xl mx-auto text-base">
            We don't just teach — we transform. Every student leaves Mayur with skills, values, and purpose.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-14">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className={`relative rounded-2xl p-7 border ${card.border} ${card.hover} bg-gradient-to-br ${card.bg} transition-all duration-300 cursor-default group ${
                card.featured ? "ring-2 ring-[#22C55E]/30 shadow-lg" : ""
              }`}
            >
              {card.featured && (
                <span className="absolute -top-3 left-6 bg-[#22C55E] text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                  Most Important
                </span>
              )}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-200 shadow-sm"
                style={{ backgroundColor: card.color }}
              >
                <card.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-[#0F172A] font-bold text-xl mb-1">{card.title}</h3>
              <p className="text-sm font-semibold mb-3" style={{ color: card.color }}>
                {card.subtitle}
              </p>
              <p className="text-[#64748B] text-sm leading-relaxed">{card.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Feature pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {features.map((f, i) => (
            <motion.div
              key={f.text}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
              className="flex items-center gap-3 p-4 bg-white rounded-xl border border-[#E2E8F0] hover:border-[#2563EB]/30 hover:shadow-sm transition-all"
            >
              <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                <f.icon className="w-4 h-4 text-[#2563EB]" />
              </div>
              <span className="text-[#0F172A] text-sm font-medium">{f.text}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
