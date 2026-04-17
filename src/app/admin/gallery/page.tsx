"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AdminHeader } from "@/components/admin/admin-header";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { Upload, Trash2, X, Plus } from "lucide-react";
import { toast } from "sonner";

const categories = ["All", "Sports", "Academics", "Events", "Cultural", "Awards"];

const initialPhotos = [
  { id: 1, title: "Annual Sports Day 2025", category: "Sports", color: "from-blue-400 to-blue-600", emoji: "🏃" },
  { id: 2, title: "Science Exhibition", category: "Academics", color: "from-green-400 to-green-600", emoji: "🔬" },
  { id: 3, title: "Cultural Program", category: "Cultural", color: "from-purple-400 to-purple-600", emoji: "🎭" },
  { id: 4, title: "Independence Day", category: "Events", color: "from-orange-400 to-orange-600", emoji: "🇮🇳" },
  { id: 5, title: "Cricket Match", category: "Sports", color: "from-yellow-400 to-yellow-600", emoji: "🏏" },
  { id: 6, title: "Award Ceremony", category: "Awards", color: "from-amber-400 to-amber-600", emoji: "🏆" },
];

export default function AdminGallery() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [photos, setPhotos] = useState(initialPhotos);
  const [activeCategory, setActiveCategory] = useState("All");
  const [showUpload, setShowUpload] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState("Events");

  const filtered = activeCategory === "All" ? photos : photos.filter(p => p.category === activeCategory);

  const deletePhoto = (id: number) => {
    setPhotos(prev => prev.filter(p => p.id !== id));
    toast.success("Photo deleted");
  };

  const addPhoto = () => {
    if (!newTitle.trim()) { toast.error("Please enter a title"); return; }
    const colors = ["from-blue-400 to-blue-600", "from-green-400 to-green-600", "from-purple-400 to-purple-600", "from-orange-400 to-orange-600"];
    const emojis = ["📷", "🎯", "🌟", "🎪", "🎓"];
    setPhotos(prev => [...prev, {
      id: Date.now(),
      title: newTitle,
      category: newCategory,
      color: colors[Math.floor(Math.random() * colors.length)],
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
    }]);
    setNewTitle("");
    setShowUpload(false);
    toast.success("Photo added successfully");
  };

  return (
    <>
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="lg:pl-64 min-h-screen bg-[#F8FAFC]">
        <AdminHeader onMenuClick={() => setSidebarOpen(true)} title="Gallery Management" />
        <main className="p-4 sm:p-6 space-y-5">
          {/* Toolbar */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex gap-2 overflow-x-auto pb-1">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                    activeCategory === cat
                      ? "bg-[#2563EB] text-white"
                      : "bg-white text-[#64748B] border border-[#E2E8F0]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowUpload(true)}
              className="flex items-center gap-2 bg-[#2563EB] text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#1D4ED8] transition-colors shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add Photo</span>
            </button>
          </div>

          {/* Upload Modal */}
          <AnimatePresence>
            {showUpload && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
              >
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl"
                >
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="font-bold text-[#0F172A]">Add New Photo</h3>
                    <button onClick={() => setShowUpload(false)} className="text-[#94A3B8] hover:text-[#64748B]">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Upload area */}
                  <div className="border-2 border-dashed border-[#E2E8F0] rounded-xl p-8 text-center mb-4 hover:border-[#2563EB] transition-colors cursor-pointer">
                    <Upload className="w-8 h-8 text-[#94A3B8] mx-auto mb-2" />
                    <p className="text-[#64748B] text-sm">Click to upload or drag & drop</p>
                    <p className="text-[#94A3B8] text-xs mt-1">PNG, JPG up to 10MB</p>
                  </div>

                  <input
                    type="text"
                    placeholder="Photo title *"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  >
                    {categories.filter(c => c !== "All").map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>

                  <div className="flex gap-3">
                    <button
                      onClick={() => setShowUpload(false)}
                      className="flex-1 py-3 rounded-xl border border-[#E2E8F0] text-[#64748B] text-sm font-semibold hover:bg-[#F8FAFC] transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={addPhoto}
                      className="flex-1 py-3 rounded-xl bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition-colors"
                    >
                      Add Photo
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            <AnimatePresence>
              {filtered.map((photo) => (
                <motion.div
                  key={photo.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className={`relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br ${photo.color} group`}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-5xl opacity-25">{photo.emoji}</span>
                  </div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center gap-2">
                    <button
                      onClick={() => deletePhoto(photo.id)}
                      className="opacity-0 group-hover:opacity-100 transition-all p-2 bg-red-500 rounded-xl text-white hover:bg-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent">
                    <p className="text-white font-semibold text-xs truncate">{photo.title}</p>
                    <span className="text-white/70 text-xs">{photo.category}</span>
                  </div>
                </motion.div>
              ))}

              {/* Upload placeholder */}
              <motion.div
                layout
                onClick={() => setShowUpload(true)}
                className="aspect-square rounded-2xl border-2 border-dashed border-[#E2E8F0] flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-[#2563EB] hover:bg-blue-50 transition-all group"
              >
                <Upload className="w-8 h-8 text-[#94A3B8] group-hover:text-[#2563EB] transition-colors" />
                <span className="text-[#94A3B8] group-hover:text-[#2563EB] text-xs font-medium transition-colors">Upload</span>
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </>
  );
}
