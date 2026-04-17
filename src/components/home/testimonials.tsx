"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Ramesh Kumar",
    role: "Parent of Class VIII Student",
    text: "My son has changed completely since joining Mayur School. Not just in studies — his discipline, respect for elders, and overall character has improved dramatically. The teachers genuinely care.",
    rating: 5,
    avatar: "RK",
    color: "bg-blue-500",
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Parent of Class X Student",
    text: "My daughter scored 85% in board exams this year. The teachers at Mayur give individual attention to every student. We couldn't be happier with this school's approach to education.",
    rating: 5,
    avatar: "PS",
    color: "bg-green-500",
  },
  {
    id: 3,
    name: "Suresh Meena",
    role: "Parent of Class V Student",
    text: "What I love most is the focus on values, not just marks. My child comes home happy, disciplined, and always ready to help. That's what real education looks like.",
    rating: 5,
    avatar: "SM",
    color: "bg-purple-500",
  },
  {
    id: 4,
    name: "Anita Joshi",
    role: "Alumni, now in Class XII",
    text: "I studied at Mayur for 5 years and it shaped who I am. The morning prayers, discipline routines, and teacher mentorship — I still carry those lessons with me every day.",
    rating: 5,
    avatar: "AJ",
    color: "bg-orange-500",
  },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => {
      setCurrent((c) => (c + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(t);
  }, [auto]);

  const go = (dir: 1 | -1) => {
    setAuto(false);
    setCurrent((c) => (c + dir + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-[#2563EB] font-semibold text-sm tracking-wider uppercase mb-2">
            What Parents Say
          </p>
          <h2 className="text-3xl font-black text-[#0F172A]">Real Stories, Real Impact</h2>
        </motion.div>

        {/* Slider */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="bg-[#F8FAFC] rounded-3xl p-8 sm:p-10 border border-[#E2E8F0] relative overflow-hidden"
            >
              {/* Quote icon */}
              <Quote className="absolute top-6 right-8 w-16 h-16 text-[#E2E8F0]" />

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {[...Array(testimonials[current].rating)].map((_, i) => (
                  <span key={i} className="text-amber-400 text-lg">★</span>
                ))}
              </div>

              <p className="text-[#0F172A] text-lg sm:text-xl font-medium leading-relaxed mb-8 relative z-10">
                "{testimonials[current].text}"
              </p>

              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-full ${testimonials[current].color} flex items-center justify-center text-white font-bold text-sm shrink-0`}
                >
                  {testimonials[current].avatar}
                </div>
                <div>
                  <p className="font-bold text-[#0F172A]">{testimonials[current].name}</p>
                  <p className="text-[#64748B] text-sm">{testimonials[current].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => go(-1)}
              className="w-10 h-10 rounded-full border border-[#E2E8F0] bg-white hover:border-[#2563EB] hover:text-[#2563EB] flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setAuto(false); setCurrent(i); }}
                  className={`rounded-full transition-all duration-300 ${
                    i === current ? "w-6 h-2.5 bg-[#2563EB]" : "w-2.5 h-2.5 bg-[#E2E8F0] hover:bg-[#94A3B8]"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => go(1)}
              className="w-10 h-10 rounded-full border border-[#E2E8F0] bg-white hover:border-[#2563EB] hover:text-[#2563EB] flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
