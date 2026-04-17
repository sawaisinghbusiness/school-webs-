"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { CheckCircle, Clock, FileText, Phone, ArrowRight } from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const schema = z.object({
  studentName: z.string().min(2, "Student name is required"),
  dob: z.string().min(1, "Date of birth is required"),
  applyingForClass: z.string().min(1, "Class is required"),
  parentName: z.string().min(2, "Parent name is required"),
  phone: z.string().min(10, "Valid phone number required").max(10),
  email: z.string().email("Valid email required").optional().or(z.literal("")),
  address: z.string().min(5, "Address is required"),
  message: z.string().optional(),
});
type FormData = z.infer<typeof schema>;

const steps = [
  { icon: FileText, title: "Fill the Form", desc: "Complete the online application form below." },
  { icon: Phone, title: "Get a Call", desc: "Our team will contact you within 24 hours." },
  { icon: CheckCircle, title: "Confirmation", desc: "Visit school for document verification." },
  { icon: Clock, title: "Admission Done", desc: "Receive your admission letter and start!" },
];

export function AdmissionsPage() {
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
      await addDoc(collection(db, "admissions"), {
        ...data,
        status: "pending",
        createdAt: serverTimestamp(),
      });
      setSubmitted(true);
      reset();
      toast.success("Application submitted successfully!");
    } catch {
      toast.error("Failed to submit. Please try again or call us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0F172A] to-[#1E3A5F] py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-flex items-center gap-2 bg-[#22C55E]/15 border border-[#22C55E]/30 text-[#22C55E] text-sm font-semibold px-4 py-2 rounded-full mb-5"
          >
            <Clock className="w-4 h-4" />
            Admissions Open 2026–27
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-black text-white mb-5"
          >
            Apply for Admission
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 text-lg"
          >
            Limited seats available. Fill the form and we'll guide you through the rest.
          </motion.p>
        </div>
      </section>

      {/* Process */}
      <section className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl font-black text-[#0F172A]">Admission Process</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center relative"
              >
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-6 left-[60%] right-[-40%] h-px bg-[#E2E8F0]" />
                )}
                <div className="w-12 h-12 rounded-full bg-[#2563EB] text-white flex items-center justify-center mx-auto mb-3 relative z-10">
                  <step.icon className="w-5 h-5" />
                </div>
                <div className="text-xs text-[#64748B] font-bold uppercase tracking-wider mb-1">Step {i + 1}</div>
                <h3 className="font-bold text-[#0F172A] mb-1">{step.title}</h3>
                <p className="text-[#64748B] text-xs">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center bg-white rounded-3xl p-12 border border-[#E2E8F0] shadow-lg"
            >
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
                <CheckCircle className="w-10 h-10 text-[#22C55E]" />
              </div>
              <h2 className="text-2xl font-black text-[#0F172A] mb-3">Application Submitted!</h2>
              <p className="text-[#64748B] mb-6">
                Thank you! Our team will contact you within 24 hours to guide you through the next steps.
              </p>
              <Button onClick={() => setSubmitted(false)} variant="primary">
                Submit Another
                <ArrowRight className="w-4 h-4" />
              </Button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E2E8F0] shadow-lg"
            >
              <h2 className="text-2xl font-black text-[#0F172A] mb-2">Application Form</h2>
              <p className="text-[#64748B] text-sm mb-7">All fields marked * are required.</p>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <Input
                    label="Student Name *"
                    placeholder="Enter full name"
                    error={errors.studentName?.message}
                    {...register("studentName")}
                  />
                  <Input
                    label="Date of Birth *"
                    type="date"
                    error={errors.dob?.message}
                    {...register("dob")}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-[#0F172A]">Applying for Class *</label>
                  <select
                    className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] bg-white text-[#0F172A] text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition-all"
                    {...register("applyingForClass")}
                  >
                    <option value="">Select class</option>
                    {["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"].map((c) => (
                      <option key={c} value={c}>Class {c}</option>
                    ))}
                  </select>
                  {errors.applyingForClass && (
                    <p className="text-xs text-red-500">{errors.applyingForClass.message}</p>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <Input
                    label="Parent / Guardian Name *"
                    placeholder="Enter parent name"
                    error={errors.parentName?.message}
                    {...register("parentName")}
                  />
                  <Input
                    label="Phone Number *"
                    placeholder="10-digit mobile number"
                    error={errors.phone?.message}
                    {...register("phone")}
                  />
                </div>

                <Input
                  label="Email Address"
                  type="email"
                  placeholder="Optional"
                  error={errors.email?.message}
                  {...register("email")}
                />

                <Textarea
                  label="Home Address *"
                  placeholder="Enter complete address"
                  rows={3}
                  error={errors.address?.message}
                  {...register("address")}
                />

                <Textarea
                  label="Message / Questions"
                  placeholder="Any specific questions or requests? (Optional)"
                  rows={3}
                  {...register("message")}
                />

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={loading}
                >
                  {loading ? "Submitting..." : "Submit Application"}
                  {!loading && <ArrowRight className="w-4 h-4" />}
                </Button>

                <p className="text-center text-xs text-[#94A3B8]">
                  Or call us directly:{" "}
                  <a href="tel:+919999999999" className="text-[#2563EB] font-medium">
                    +91 99999 99999
                  </a>
                </p>
              </form>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
