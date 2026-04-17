"use client";
import { motion } from "framer-motion";
import { CheckCircle, Users, Award, BookOpen, Heart } from "lucide-react";

const team = [
  { name: "Rajendra Singh", role: "Principal", exp: "18 Years Exp.", avatar: "RS", color: "bg-blue-500" },
  { name: "Sunita Sharma", role: "Senior Teacher", exp: "12 Years Exp.", avatar: "SS", color: "bg-green-500" },
  { name: "Mahesh Kumar", role: "Science Teacher", exp: "10 Years Exp.", avatar: "MK", color: "bg-purple-500" },
  { name: "Kavita Mehta", role: "Math Teacher", exp: "8 Years Exp.", avatar: "KM", color: "bg-orange-500" },
  { name: "Deepak Jain", role: "Social Science", exp: "9 Years Exp.", avatar: "DJ", color: "bg-pink-500" },
  { name: "Priti Verma", role: "Hindi Teacher", exp: "7 Years Exp.", avatar: "PV", color: "bg-teal-500" },
];

const milestones = [
  { year: "2014", event: "School Founded with 45 students" },
  { year: "2016", event: "First RBSE Board result — 90% pass rate" },
  { year: "2018", event: "Expanded to full primary section (I–V)" },
  { year: "2020", event: "500+ student milestone achieved" },
  { year: "2022", event: "New building & science lab inaugurated" },
  { year: "2024", event: "95% pass rate — best in district" },
];

export function AboutPage() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0F172A] to-[#1E3A5F] py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#22C55E] font-semibold text-sm tracking-wider uppercase mb-3"
          >
            Our Story
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-black text-white mb-5"
          >
            About Mayur School
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 text-lg max-w-2xl mx-auto"
          >
            A school built on truth, discipline, and genuine care for every child.
          </motion.p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-[#2563EB] font-semibold text-sm uppercase tracking-wider mb-2">Our Mission</p>
              <h2 className="text-3xl font-black text-[#0F172A] mb-5">
                Real growth, not show.
              </h2>
              <p className="text-[#475569] leading-relaxed mb-4">
                At Mayur School, we believe education goes far beyond textbooks. From the first bench to the last, every student receives equal attention, respect, and guidance.
              </p>
              <p className="text-[#475569] leading-relaxed mb-6">
                We focus on building individuals who are disciplined, value-driven, and ready to contribute to society — not just students who pass exams.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  "Equal attention for all",
                  "Values-based education",
                  "No fake promises",
                  "Merit-based growth",
                  "Individual mentoring",
                  "Purpose-driven learning",
                ].map((v) => (
                  <div key={v} className="flex items-center gap-2 text-sm text-[#0F172A]">
                    <CheckCircle className="w-4 h-4 text-[#22C55E] shrink-0" />
                    {v}
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { icon: Users, num: "500+", label: "Students", color: "text-blue-600", bg: "bg-blue-50" },
                { icon: Award, num: "95%", label: "Pass Rate", color: "text-green-600", bg: "bg-green-50" },
                { icon: BookOpen, num: "30+", label: "Teachers", color: "text-purple-600", bg: "bg-purple-50" },
                { icon: Heart, num: "10+", label: "Years", color: "text-orange-600", bg: "bg-orange-50" },
              ].map((s) => (
                <div key={s.label} className={`${s.bg} rounded-2xl p-5 text-center`}>
                  <s.icon className={`w-7 h-7 ${s.color} mx-auto mb-2`} />
                  <div className={`text-3xl font-black ${s.color}`}>{s.num}</div>
                  <div className="text-[#64748B] text-sm font-medium">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <p className="text-[#2563EB] font-semibold text-sm uppercase tracking-wider mb-2">Our Journey</p>
            <h2 className="text-3xl font-black text-[#0F172A]">Milestones</h2>
          </motion.div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-[#E2E8F0]" />
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative flex gap-6 pb-8 last:pb-0"
              >
                <div className="w-16 h-16 rounded-full bg-[#2563EB] flex items-center justify-center shrink-0 z-10 text-white font-bold text-sm">
                  {m.year}
                </div>
                <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 flex-1 hover:shadow-sm transition-shadow">
                  <p className="text-[#0F172A] font-medium">{m.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <p className="text-[#2563EB] font-semibold text-sm uppercase tracking-wider mb-2">Our Faculty</p>
            <h2 className="text-3xl font-black text-[#0F172A]">Meet the Teachers</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl border border-[#E2E8F0] p-6 text-center hover:shadow-md transition-all"
              >
                <div className={`w-16 h-16 rounded-full ${member.color} flex items-center justify-center text-white font-bold text-xl mx-auto mb-4`}>
                  {member.avatar}
                </div>
                <h3 className="font-bold text-[#0F172A] mb-1">{member.name}</h3>
                <p className="text-[#2563EB] text-sm font-medium mb-1">{member.role}</p>
                <p className="text-[#94A3B8] text-xs">{member.exp}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
