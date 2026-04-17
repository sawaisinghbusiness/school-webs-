"use client";
import { motion } from "framer-motion";
import { BookOpen, Dumbbell, Music, Globe, Calculator, FlaskConical } from "lucide-react";

const classes = [
  {
    title: "Primary School",
    range: "Classes I – V",
    description: "Foundation years focusing on reading, writing, arithmetic, and building curiosity.",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-100",
    icon: BookOpen,
  },
  {
    title: "Middle School",
    range: "Classes VI – VIII",
    description: "Deeper dive into core subjects with introduction to science, social studies, and language.",
    color: "text-green-600",
    bg: "bg-green-50",
    border: "border-green-100",
    icon: Globe,
  },
  {
    title: "Secondary School",
    range: "Classes IX – X",
    description: "RBSE board preparation with rigorous academics, practicals, and exam strategy.",
    color: "text-purple-600",
    bg: "bg-purple-50",
    border: "border-purple-100",
    icon: FlaskConical,
  },
];

const subjects = [
  { name: "Mathematics", icon: Calculator, desc: "Problem solving, logical thinking, competitive math" },
  { name: "Science", icon: FlaskConical, desc: "Physics, Chemistry, Biology with lab experiments" },
  { name: "English", icon: BookOpen, desc: "Grammar, reading comprehension, writing skills" },
  { name: "Hindi", icon: Globe, desc: "Literature, grammar, and regional language proficiency" },
  { name: "Social Studies", icon: Globe, desc: "History, Geography, Civics, Economics" },
  { name: "Physical Education", icon: Dumbbell, desc: "Sports, fitness, teamwork, and healthy lifestyle" },
  { name: "Arts & Crafts", icon: Music, desc: "Creativity, expression, drawing, and painting" },
  { name: "Computer Science", icon: BookOpen, desc: "Basics of computing, internet, and digital literacy" },
];

const timetable = [
  { time: "7:00 – 7:30", activity: "Morning Assembly & Prayer" },
  { time: "7:30 – 9:30", activity: "Period 1 & 2 (Core Subjects)" },
  { time: "9:30 – 10:00", activity: "Break & Nutrition Time" },
  { time: "10:00 – 12:00", activity: "Period 3 & 4 (Language / Science)" },
  { time: "12:00 – 12:30", activity: "Lunch Break" },
  { time: "12:30 – 2:00", activity: "Period 5 & 6 (Practicals / Arts)" },
  { time: "2:00 – 2:30", activity: "Evening Prayer & Cleanup" },
];

export function AcademicsPage() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0F172A] to-[#1E3A5F] py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[#22C55E] font-semibold text-sm tracking-wider uppercase mb-3"
          >
            What We Teach
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-black text-white mb-5"
          >
            Our Academics
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 text-lg"
          >
            RBSE curriculum delivered with excellence, passion, and purpose.
          </motion.p>
        </div>
      </section>

      {/* Class sections */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl font-black text-[#0F172A]">School Sections</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {classes.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className={`rounded-2xl p-7 border ${c.border} ${c.bg} transition-all cursor-default`}
              >
                <div className={`w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center mb-5`}>
                  <c.icon className={`w-6 h-6 ${c.color}`} />
                </div>
                <div className={`text-xs font-bold uppercase tracking-wider ${c.color} mb-1`}>{c.range}</div>
                <h3 className="text-[#0F172A] font-bold text-xl mb-3">{c.title}</h3>
                <p className="text-[#64748B] text-sm leading-relaxed">{c.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Subjects */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl font-black text-[#0F172A]">Subjects Offered</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {subjects.map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="bg-white rounded-xl border border-[#E2E8F0] p-5 hover:shadow-sm hover:border-[#2563EB]/30 transition-all"
              >
                <s.icon className="w-6 h-6 text-[#2563EB] mb-3" />
                <h3 className="font-bold text-[#0F172A] mb-1">{s.name}</h3>
                <p className="text-[#64748B] text-xs leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timetable */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl font-black text-[#0F172A]">Daily Schedule</h2>
            <p className="text-[#64748B] mt-2">A structured day builds structured habits.</p>
          </motion.div>
          <div className="rounded-2xl border border-[#E2E8F0] overflow-hidden">
            {timetable.map((row, i) => (
              <motion.div
                key={row.time}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`flex items-center gap-6 px-6 py-4 ${i % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"} border-b border-[#E2E8F0] last:border-0`}
              >
                <span className="text-[#2563EB] font-semibold text-sm w-28 shrink-0">{row.time}</span>
                <span className="text-[#0F172A] font-medium text-sm">{row.activity}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
