"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, Phone } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#0F172A] via-[#1E3A5F] to-[#0F172A] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.3, 1], rotate: [0, 15, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute -top-20 -right-20 w-64 h-64 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(37,99,235,0.2) 0%, transparent 70%)" }}
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 15, repeat: Infinity, delay: 3 }}
          className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(34,197,94,0.15) 0%, transparent 70%)" }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 bg-[#22C55E]/15 border border-[#22C55E]/30 text-[#22C55E] text-sm font-semibold px-4 py-2 rounded-full mb-6"
        >
          <Clock className="w-4 h-4" />
          Admissions Open 2026
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-5xl font-black text-white mb-4"
        >
          Don't miss your child's
          <span className="block text-[#22C55E]">bright future.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-white/70 text-lg mb-3"
        >
          Limited seats available for session 2026–27.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 }}
          className="text-white/50 text-sm mb-10"
        >
          Classes I to X • RBSE Board • Co-educational
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link href="/admissions">
            <Button size="lg" variant="accent">
              Apply Now — Free
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
          <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer">
            <Button size="lg" variant="outline">
              <Phone className="w-5 h-5" />
              WhatsApp Enquiry
            </Button>
          </a>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-10 flex flex-wrap justify-center gap-6"
        >
          {[
            "✅ RBSE Affiliated",
            "✅ No hidden fees",
            "✅ Free counseling session",
            "✅ Merit-based scholarships",
          ].map((item) => (
            <span key={item} className="text-white/50 text-sm">{item}</span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
