"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight, Target, Heart, Globe } from "lucide-react";

const values = [
  "Build discipline",
  "Strengthen character",
  "Provide quality education",
  "Develop clear purpose and goals",
];

const outcomes = [
  { icon: Globe, text: "Serve society & the nation" },
  { icon: Target, text: "Build their own identity" },
  { icon: Heart, text: "Support the weak and uplift others" },
];

export function AboutSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Main card */}
            <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-[#0F172A] to-[#1E3A5F] aspect-[4/5] max-w-md mx-auto relative">
              {/* Decorative circles */}
              <div className="absolute top-8 right-8 w-32 h-32 rounded-full border-2 border-white/10" />
              <div className="absolute bottom-12 left-6 w-20 h-20 rounded-full bg-[#2563EB]/20" />

              {/* Content inside image card */}
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-5">
                  <p className="text-white/80 text-sm font-medium mb-3">A Mayurite stands out because:</p>
                  {[
                    "Improves every single day",
                    "Supports the weak",
                    "Values quality over quantity",
                    "Never gives up",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 py-1.5">
                      <CheckCircle className="w-4 h-4 text-[#22C55E] shrink-0" />
                      <span className="text-white/90 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* School building placeholder */}
              <div className="absolute inset-0 flex items-center justify-center opacity-20">
                <span className="text-9xl">🏫</span>
              </div>
            </div>

            {/* Stats overlay cards */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 bg-white rounded-2xl p-4 shadow-xl border border-[#E2E8F0]"
            >
              <div className="text-2xl font-black text-[#2563EB]">500+</div>
              <div className="text-[#64748B] text-xs font-medium">Happy Students</div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-xl border border-[#E2E8F0]"
            >
              <div className="text-2xl font-black text-[#22C55E]">95%</div>
              <div className="text-[#64748B] text-xs font-medium">Pass Rate</div>
            </motion.div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[#2563EB] font-semibold text-sm tracking-wider uppercase mb-2">
              About Mayur School
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0F172A] mb-5 leading-tight">
              At Mayur, every child matters.
            </h2>

            <p className="text-[#475569] text-base leading-relaxed mb-4">
              From the first bench to the last, each student gets equal attention and respect.
              We focus on <strong className="text-[#0F172A]">real growth, not show</strong>. No fake promises. No unnecessary marketing.
            </p>

            <p className="text-[#475569] text-base leading-relaxed mb-7">
              Our goal is simple — build strong individuals who can face the world with confidence, character, and clarity of purpose.
            </p>

            {/* Values list */}
            <div className="mb-8">
              <p className="font-semibold text-[#0F172A] mb-3">Our goal is to:</p>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {values.map((v) => (
                  <div key={v} className="flex items-center gap-2.5 bg-blue-50 rounded-xl px-4 py-2.5">
                    <CheckCircle className="w-4 h-4 text-[#2563EB] shrink-0" />
                    <span className="text-[#0F172A] text-sm font-medium">{v}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Outcomes */}
            <div className="mb-8">
              <p className="font-semibold text-[#0F172A] mb-3">We prepare students to:</p>
              <div className="flex flex-col gap-3">
                {outcomes.map((o) => (
                  <div key={o.text} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center shrink-0">
                      <o.icon className="w-4 h-4 text-[#22C55E]" />
                    </div>
                    <span className="text-[#475569] text-sm">{o.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <Link href="/about">
              <Button size="md" variant="primary">
                Learn More About Us
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
