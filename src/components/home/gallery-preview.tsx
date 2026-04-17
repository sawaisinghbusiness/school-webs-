"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { X, ArrowRight, ZoomIn } from "lucide-react";

// Placeholder gallery items with colored gradients
const galleryItems = [
  { id: 1, title: "Annual Sports Day", category: "Sports", color: "from-blue-400 to-blue-600", emoji: "🏃" },
  { id: 2, title: "Science Exhibition", category: "Academics", color: "from-green-400 to-green-600", emoji: "🔬" },
  { id: 3, title: "Cultural Program", category: "Events", color: "from-purple-400 to-purple-600", emoji: "🎭" },
  { id: 4, title: "Independence Day", category: "Events", color: "from-orange-400 to-orange-600", emoji: "🇮🇳" },
  { id: 5, title: "Classroom Activity", category: "Academics", color: "from-pink-400 to-pink-600", emoji: "📚" },
  { id: 6, title: "Sports Championship", category: "Sports", color: "from-yellow-400 to-yellow-600", emoji: "🏆" },
];

export function GalleryPreview() {
  const [selected, setSelected] = useState<typeof galleryItems[0] | null>(null);

  return (
    <section className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <p className="text-[#2563EB] font-semibold text-sm tracking-wider uppercase mb-2">
              Our Memories
            </p>
            <h2 className="text-3xl font-black text-[#0F172A]">School Gallery</h2>
          </div>
          <Link href="/gallery">
            <Button variant="outline" size="sm">
              View All Photos
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelected(item)}
              className={`relative aspect-square rounded-2xl overflow-hidden cursor-pointer bg-gradient-to-br ${item.color} group`}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-7xl opacity-30">{item.emoji}</span>
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-200 flex items-center justify-center">
                <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-all duration-200 scale-75 group-hover:scale-100" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                <p className="text-white font-semibold text-sm">{item.title}</p>
                <p className="text-white/70 text-xs">{item.category}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-lg aspect-square rounded-3xl overflow-hidden bg-gradient-to-br ${selected.color}`}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-9xl opacity-40">{selected.emoji}</span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent">
                <p className="text-white font-bold text-xl">{selected.title}</p>
                <p className="text-white/70">{selected.category}</p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-black/40 hover:bg-black/60 rounded-full flex items-center justify-center text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
