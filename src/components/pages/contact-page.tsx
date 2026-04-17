"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { MapPin, Phone, Mail, Clock, CheckCircle, ArrowRight } from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid phone required").max(10),
  email: z.string().email("Valid email required").optional().or(z.literal("")),
  subject: z.string().min(2, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});
type FormData = z.infer<typeof schema>;

const contactInfo = [
  {
    icon: MapPin,
    title: "Address",
    lines: ["Near Main Market", "Rajasthan, India – 302001"],
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: Phone,
    title: "Phone",
    lines: ["+91 99999 99999", "+91 88888 88888"],
    color: "text-green-600",
    bg: "bg-green-50",
    href: "tel:+919999999999",
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["info@mayurschool.in", "admissions@mayurschool.in"],
    color: "text-purple-600",
    bg: "bg-purple-50",
    href: "mailto:info@mayurschool.in",
  },
  {
    icon: Clock,
    title: "Office Hours",
    lines: ["Mon – Sat: 7:00 AM – 3:00 PM", "Sunday: Closed"],
    color: "text-orange-600",
    bg: "bg-orange-50",
  },
];

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      await addDoc(collection(db, "contacts"), {
        ...data,
        createdAt: serverTimestamp(),
      });
      setSubmitted(true);
      reset();
      toast.success("Message sent successfully!");
    } catch {
      toast.error("Failed to send. Please call us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0F172A] to-[#1E3A5F] py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-black text-white mb-4"
          >
            Get in Touch
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/70 text-lg"
          >
            We're here to answer your questions. Reach out anytime.
          </motion.p>
        </div>
      </section>

      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Info */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="grid sm:grid-cols-2 gap-4 mb-8"
              >
                {contactInfo.map((info, i) => (
                  <motion.div
                    key={info.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white rounded-2xl p-5 border border-[#E2E8F0] hover:shadow-sm transition-shadow"
                  >
                    <div className={`w-10 h-10 rounded-xl ${info.bg} flex items-center justify-center mb-3`}>
                      <info.icon className={`w-5 h-5 ${info.color}`} />
                    </div>
                    <h3 className="font-bold text-[#0F172A] text-sm mb-2">{info.title}</h3>
                    {info.lines.map((line, j) => (
                      <p key={j} className="text-[#64748B] text-xs leading-relaxed">
                        {info.href && j === 0 ? (
                          <a href={info.href} className="hover:text-[#2563EB] transition-colors">{line}</a>
                        ) : line}
                      </p>
                    ))}
                  </motion.div>
                ))}
              </motion.div>

              {/* Map */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-sm"
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.9!2d75.8!3d26.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDU0JzAwLjAiTiA3NcKwNDgnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="Mayur School Location"
                />
              </motion.div>
            </div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              {submitted ? (
                <div className="bg-white rounded-3xl p-10 border border-[#E2E8F0] shadow-lg text-center h-full flex flex-col items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-[#22C55E]" />
                  </div>
                  <h3 className="text-xl font-black text-[#0F172A] mb-2">Message Sent!</h3>
                  <p className="text-[#64748B] mb-5">We'll respond within 24 hours.</p>
                  <Button onClick={() => setSubmitted(false)}>Send Another</Button>
                </div>
              ) : (
                <div className="bg-white rounded-3xl p-8 border border-[#E2E8F0] shadow-lg">
                  <h2 className="text-2xl font-black text-[#0F172A] mb-1">Send a Message</h2>
                  <p className="text-[#64748B] text-sm mb-6">We typically respond within 24 hours.</p>

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <Input label="Your Name *" placeholder="Full name" error={errors.name?.message} {...register("name")} />
                      <Input label="Phone *" placeholder="10-digit number" error={errors.phone?.message} {...register("phone")} />
                    </div>
                    <Input label="Email" type="email" placeholder="Optional" error={errors.email?.message} {...register("email")} />
                    <Input label="Subject *" placeholder="What is this about?" error={errors.subject?.message} {...register("subject")} />
                    <Textarea label="Message *" placeholder="Write your message..." rows={5} error={errors.message?.message} {...register("message")} />
                    <Button type="submit" size="lg" className="w-full" disabled={loading}>
                      {loading ? "Sending..." : "Send Message"}
                      {!loading && <ArrowRight className="w-4 h-4" />}
                    </Button>
                  </form>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
