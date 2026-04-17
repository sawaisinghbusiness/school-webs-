"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";

const categories = ["All", "Sports", "Academics", "Events", "Cultural", "Awards"];

const galleryItems = [
  { id: 1, title: "Annual Sports Day 2025", category: "Sports", color: "from-blue-400 to-blue-600", emoji: "🏃", year: "2025" },
  { id: 2, title: "Science Exhibition", category: "Academics", color: "from-green-400 to-green-600", emoji: "🔬", year: "2025" },
  { id: 3, title: "Cultural Program", category: "Cultural", color: "from-purple-400 to-purple-600", emoji: "🎭", year: "2025" },
  { id: 4, title: "Independence Day", category: "Events", color: "from-orange-400 to-orange-600", emoji: "🇮🇳", year: "2025" },
  { id: 5, title: "Math Olympiad", category: "Academics", color: "from-pink-400 to-pink-600", emoji: "📐", year: "2024" },
  { id: 6, title: "Cricket Championship", category: "Sports", color: "from-yellow-400 to-yellow-600", emoji: "🏏", year: "2024" },
  { id: 7, title: "Republic Day 2024", category: "Events", color: "from-red-400 to-red-600", emoji: "🎌", year: "2024" },
  { id: 8, title: "Award Ceremony", category: "Awards", color: "from-amber-400 to-amber-600", emoji: "🏆", year: "2024" },
  { id: 9, title: "Dance Performance", category: "Cultural", color: "from-teal-400 to-teal-600", emoji: "💃", year: "2024" },
  { id: 10, title: "Chess Tournament", category: "Sports", color: "from-indigo-400 to-indigo-600", emoji: "♟️", year: "2023" },
  { id: 11, title: "Reading Week", category: "Academics", color: "from-cyan-400 to-cyan-600", emoji: "📚", year: "2023" },
  { id: 12, title: "Teachers Day", category: "Events", color: "from-rose-400 to-rose-600", emoji: "👩‍🏫", year: "2023" },
];

export function GalleryPage() {
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState<typeof galleryItems[0] | null>(null);

  const filtered =
    active === "All" ? galleryItems : galleryItems.filter((g) => g.category === active);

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
            School Gallery
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/70 text-lg"
          >
            Memories of discipline, achievement, and joy — captured forever.
          </motion.p>
        </div>
      </section>

      {/* Filter */}
      <section className="sticky top-16 z-30 bg-white border-b border-[#E2E8F0] py-4">
        <div className="max-w-7xl mx-auto px-4 flex gap-2 overflow-x-auto pb-0 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                active === cat
                  ? "bg-[#2563EB] text-white shadow-sm"
                  : "bg-[#F8FAFC] text-[#64748B] hover:bg-blue-50 hover:text-[#2563EB]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="py-12 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            <AnimatePresence>
              {filtered.map((item, i) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.04 }}
                  whileHover={{ scale: 1.03 }}
                  onClick={() => setSelected(item)}
                  className={`relative aspect-square rounded-2xl overflow-hidden cursor-pointer bg-gradient-to-br ${item.color} group`}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-6xl opacity-25">{item.emoji}</span>
                  </div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                    <ZoomIn className="w-7 h-7 text-white opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent">
                    <p className="text-white font-semibold text-xs">{item.title}</p>
                    <p className="text-white/60 text-xs">{item.year}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-lg aspect-square rounded-3xl overflow-hidden bg-gradient-to-br ${selected.color}`}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-9xl opacity-30">{selected.emoji}</span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/70 to-transparent">
                <p className="text-white font-bold text-2xl">{selected.title}</p>
                <div className="flex gap-2 mt-2">
                  <span className="bg-white/20 text-white text-xs px-2.5 py-1 rounded-full">{selected.category}</span>
                  <span className="bg-white/20 text-white text-xs px-2.5 py-1 rounded-full">{selected.year}</span>
                </div>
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
    </div>
  );
}
