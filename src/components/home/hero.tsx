"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, CheckCircle } from "lucide-react";

const trustBadges = [
  { label: "RBSE Affiliated", icon: "🏫" },
  { label: "10+ Years Experience", icon: "⭐" },
  { label: "95% Pass Rate", icon: "📊" },
];

// Floating shapes for background decoration
const shapes = [
  { w: 300, h: 300, top: "10%", left: "-5%", opacity: 0.08 },
  { w: 200, h: 200, top: "60%", right: "5%", opacity: 0.06 },
  { w: 150, h: 150, top: "30%", right: "20%", opacity: 0.05 },
];

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1E3A5F] to-[#0F172A]">
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 15, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-20 -left-20 w-96 h-96 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(37,99,235,0.2) 0%, transparent 70%)" }}
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], rotate: [0, -20, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 5 }}
          className="absolute bottom-0 right-0 w-80 h-80 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(34,197,94,0.15) 0%, transparent 70%)" }}
        />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap gap-2 mb-6"
            >
              {trustBadges.map((badge) => (
                <span
                  key={badge.label}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white/10 backdrop-blur-sm text-white/80 border border-white/10"
                >
                  <span>{badge.icon}</span>
                  {badge.label}
                </span>
              ))}
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-[#22C55E] font-semibold text-sm tracking-[0.2em] uppercase mb-3"
            >
              Welcome to Mayur School
            </motion.p>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-6"
            >
              DISCIPLINE
              <span className="block text-[#2563EB]">CHARACTER</span>
              <span className="block text-[#22C55E]">PROGRESS</span>
            </motion.h1>

            {/* Sub-heading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="text-white/70 text-base sm:text-lg leading-relaxed mb-8 max-w-lg"
            >
              We shape students who grow stronger every day.
              <br />
              Not just in studies, but in{" "}
              <span className="text-white font-medium">values</span>,{" "}
              <span className="text-white font-medium">purpose</span>, and{" "}
              <span className="text-white font-medium">life</span>.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="flex flex-wrap gap-3 mb-10"
            >
              <Link href="/admissions">
                <Button size="lg" variant="primary">
                  Apply Now
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/gallery">
                <Button size="lg" variant="outline">
                  <Play className="w-4 h-4" />
                  Virtual Tour
                </Button>
              </Link>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="flex flex-wrap gap-6"
            >
              {[
                { num: "500+", label: "Students" },
                { num: "30+", label: "Teachers" },
                { num: "95%", label: "Results" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-2xl font-black text-white">{stat.num}</span>
                  <span className="text-[#94A3B8] text-xs font-medium">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right – Floating card visuals */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="hidden lg:flex relative justify-center items-center h-[500px]"
          >
            {/* Main card */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-20 w-72 rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
              style={{ background: "rgba(255,255,255,0.05)", backdropFilter: "blur(20px)" }}
            >
              <div className="p-6">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#22C55E] flex items-center justify-center mb-4">
                  <span className="text-2xl">🎓</span>
                </div>
                <h3 className="text-white font-bold text-xl mb-1">A Mayurite</h3>
                <p className="text-white/60 text-sm mb-4">stands out because:</p>
                {[
                  "Improves every day",
                  "Supports the weak",
                  "Values quality over quantity",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 py-1.5 border-b border-white/5 last:border-0">
                    <CheckCircle className="w-4 h-4 text-[#22C55E] shrink-0" />
                    <span className="text-white/80 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Floating cards */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-8 right-4 w-48 rounded-2xl p-4 border border-white/10 shadow-xl"
              style={{ background: "rgba(37,99,235,0.2)", backdropFilter: "blur(12px)" }}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-2xl">📚</span>
                <span className="text-white font-semibold text-sm">RBSE Board</span>
              </div>
              <p className="text-white/60 text-xs">Classes I to X</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute bottom-12 left-0 w-48 rounded-2xl p-4 border border-white/10 shadow-xl"
              style={{ background: "rgba(34,197,94,0.15)", backdropFilter: "blur(12px)" }}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl">🏆</span>
                <span className="text-white font-semibold text-sm">95% Results</span>
              </div>
              <p className="text-white/60 text-xs">Consistently since 2016</p>
            </motion.div>

            {/* Glow effect */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: "radial-gradient(circle at 50% 50%, rgba(37,99,235,0.1) 0%, transparent 70%)" }}
            />
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, #F8FAFC)" }}
      />
    </section>
  );
}
