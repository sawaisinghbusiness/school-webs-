"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Users, BookOpen, Trophy, Calendar } from "lucide-react";

const stats = [
  { icon: Users, value: 500, suffix: "+", label: "Students Enrolled", color: "#2563EB", bg: "bg-blue-50" },
  { icon: BookOpen, value: 30, suffix: "+", label: "Expert Teachers", color: "#22C55E", bg: "bg-green-50" },
  { icon: Trophy, value: 95, suffix: "%", label: "Pass Rate", color: "#F59E0B", bg: "bg-amber-50" },
  { icon: Calendar, value: 10, suffix: "+", label: "Years Experience", color: "#8B5CF6", bg: "bg-violet-50" },
];

function CountUp({ end, suffix }: { end: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const step = Math.ceil(end / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="py-16 bg-white border-y border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <p className="text-[#2563EB] font-semibold text-sm tracking-wider uppercase mb-2">By The Numbers</p>
          <h2 className="text-3xl font-black text-[#0F172A]">
            Proven Results, Real Impact
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(0,0,0,0.08)" }}
              className="bg-white rounded-2xl p-6 border border-[#E2E8F0] text-center cursor-default group transition-all duration-300"
            >
              <div
                className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200`}
              >
                <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
              </div>
              <div
                className="text-3xl sm:text-4xl font-black mb-1"
                style={{ color: stat.color }}
              >
                <CountUp end={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-[#64748B] text-sm font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
