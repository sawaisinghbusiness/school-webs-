"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AdminHeader } from "@/components/admin/admin-header";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { Badge } from "@/components/ui/badge";
import { Bell, Plus, Trash2, Edit2, X, CheckCircle } from "lucide-react";
import { toast } from "sonner";

type NoticeType = "Event" | "Academic" | "Holiday" | "Meeting" | "General";

interface Notice {
  id: number;
  title: string;
  content: string;
  type: NoticeType;
  date: string;
  pinned: boolean;
}

const initialNotices: Notice[] = [
  { id: 1, title: "Annual Sports Day – April 25", content: "All students must participate in Annual Sports Day on April 25. Teams to be announced by class teachers.", type: "Event", date: "Apr 15, 2026", pinned: true },
  { id: 2, title: "Parent-Teacher Meeting – April 20", content: "PTM scheduled for April 20 from 10 AM to 2 PM. All parents are requested to attend.", type: "Meeting", date: "Apr 13, 2026", pinned: true },
  { id: 3, title: "Term 2 Exam Schedule Released", content: "Term 2 exams will begin from May 5. Schedule has been shared with all class teachers.", type: "Academic", date: "Apr 10, 2026", pinned: false },
  { id: 4, title: "Holiday – Eid Al-Fitr", content: "School will remain closed on April 21 on account of Eid Al-Fitr. Classes will resume on April 22.", type: "Holiday", date: "Apr 8, 2026", pinned: false },
  { id: 5, title: "Library Hours Extended", content: "School library will now remain open from 7 AM to 3 PM on all working days.", type: "General", date: "Apr 5, 2026", pinned: false },
];

const typeColors: Record<NoticeType, string> = {
  Event: "default",
  Academic: "success",
  Holiday: "warning",
  Meeting: "danger",
  General: "outline",
} as unknown as Record<NoticeType, string>;

export default function AdminNotices() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notices, setNotices] = useState<Notice[]>(initialNotices);
  const [showForm, setShowForm] = useState(false);
  const [editNotice, setEditNotice] = useState<Notice | null>(null);
  const [form, setForm] = useState({ title: "", content: "", type: "General" as NoticeType, pinned: false });

  const resetForm = () => setForm({ title: "", content: "", type: "General", pinned: false });

  const openEdit = (notice: Notice) => {
    setEditNotice(notice);
    setForm({ title: notice.title, content: notice.content, type: notice.type, pinned: notice.pinned });
    setShowForm(true);
  };

  const saveNotice = () => {
    if (!form.title.trim() || !form.content.trim()) {
      toast.error("Title and content are required");
      return;
    }
    if (editNotice) {
      setNotices(prev => prev.map(n => n.id === editNotice.id ? { ...n, ...form } : n));
      toast.success("Notice updated");
    } else {
      setNotices(prev => [{
        id: Date.now(),
        ...form,
        date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      }, ...prev]);
      toast.success("Notice created");
    }
    setShowForm(false);
    setEditNotice(null);
    resetForm();
  };

  const deleteNotice = (id: number) => {
    setNotices(prev => prev.filter(n => n.id !== id));
    toast.success("Notice deleted");
  };

  const togglePin = (id: number) => {
    setNotices(prev => prev.map(n => n.id === id ? { ...n, pinned: !n.pinned } : n));
  };

  return (
    <>
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="lg:pl-64 min-h-screen bg-[#F8FAFC]">
        <AdminHeader onMenuClick={() => setSidebarOpen(true)} title="Notices" />
        <main className="p-4 sm:p-6 space-y-5">
          {/* Toolbar */}
          <div className="flex items-center justify-between">
            <p className="text-[#64748B] text-sm">{notices.length} notices total</p>
            <button
              onClick={() => { resetForm(); setEditNotice(null); setShowForm(true); }}
              className="flex items-center gap-2 bg-[#2563EB] text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#1D4ED8] transition-colors"
            >
              <Plus className="w-4 h-4" />
              New Notice
            </button>
          </div>

          {/* Modal */}
          <AnimatePresence>
            {showForm && (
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
                  className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto"
                >
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="font-bold text-[#0F172A]">{editNotice ? "Edit Notice" : "Create New Notice"}</h3>
                    <button onClick={() => setShowForm(false)} className="text-[#94A3B8] hover:text-[#64748B]">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="Notice title *"
                      value={form.title}
                      onChange={(e) => setForm(f => ({ ...f, title: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                    />
                    <textarea
                      placeholder="Notice content *"
                      rows={4}
                      value={form.content}
                      onChange={(e) => setForm(f => ({ ...f, content: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                    />
                    <select
                      value={form.type}
                      onChange={(e) => setForm(f => ({ ...f, type: e.target.value as NoticeType }))}
                      className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                    >
                      {["Event", "Academic", "Holiday", "Meeting", "General"].map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <div
                        onClick={() => setForm(f => ({ ...f, pinned: !f.pinned }))}
                        className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors ${form.pinned ? "bg-[#2563EB] border-[#2563EB]" : "border-[#E2E8F0]"}`}
                      >
                        {form.pinned && <CheckCircle className="w-3 h-3 text-white" />}
                      </div>
                      <span className="text-sm text-[#64748B]">Pin to top</span>
                    </label>
                  </div>

                  <div className="flex gap-3 mt-5">
                    <button
                      onClick={() => setShowForm(false)}
                      className="flex-1 py-3 rounded-xl border border-[#E2E8F0] text-[#64748B] text-sm font-semibold hover:bg-[#F8FAFC] transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={saveNotice}
                      className="flex-1 py-3 rounded-xl bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition-colors"
                    >
                      {editNotice ? "Update Notice" : "Create Notice"}
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Notices list */}
          <div className="space-y-3">
            {/* Pinned */}
            {notices.filter(n => n.pinned).length > 0 && (
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#94A3B8] mb-2">📌 Pinned</p>
                {notices.filter(n => n.pinned).map((notice) => (
                  <NoticeCard key={notice.id} notice={notice} onDelete={deleteNotice} onEdit={openEdit} onPin={togglePin} />
                ))}
              </div>
            )}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#94A3B8] mb-2 mt-4">All Notices</p>
              {notices.filter(n => !n.pinned).map((notice) => (
                <NoticeCard key={notice.id} notice={notice} onDelete={deleteNotice} onEdit={openEdit} onPin={togglePin} />
              ))}
            </div>
          </div>
        </main>
      </div>
    </>
  );
}

function NoticeCard({ notice, onDelete, onEdit, onPin }: {
  notice: Notice;
  onDelete: (id: number) => void;
  onEdit: (n: Notice) => void;
  onPin: (id: number) => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className={`bg-white rounded-xl border ${notice.pinned ? "border-blue-200 bg-blue-50/30" : "border-[#E2E8F0]"} p-4 sm:p-5 mb-3 hover:shadow-sm transition-shadow`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1.5">
            <Badge variant={
              notice.type === "Event" ? "default" :
              notice.type === "Academic" ? "success" :
              notice.type === "Holiday" ? "warning" :
              notice.type === "Meeting" ? "danger" : "outline"
            }>
              {notice.type}
            </Badge>
            {notice.pinned && <span className="text-xs text-blue-600 font-semibold">📌 Pinned</span>}
          </div>
          <h3 className="font-bold text-[#0F172A] mb-1">{notice.title}</h3>
          <p className="text-[#64748B] text-sm leading-relaxed">{notice.content}</p>
          <p className="text-[#94A3B8] text-xs mt-2">{notice.date}</p>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button onClick={() => onPin(notice.id)} className="p-2 rounded-lg text-[#94A3B8] hover:bg-[#F1F5F9] hover:text-[#2563EB] transition-colors" title="Toggle pin">
            <Bell className="w-4 h-4" />
          </button>
          <button onClick={() => onEdit(notice)} className="p-2 rounded-lg text-[#94A3B8] hover:bg-[#F1F5F9] hover:text-[#2563EB] transition-colors">
            <Edit2 className="w-4 h-4" />
          </button>
          <button onClick={() => onDelete(notice.id)} className="p-2 rounded-lg text-[#94A3B8] hover:bg-red-50 hover:text-red-500 transition-colors">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
