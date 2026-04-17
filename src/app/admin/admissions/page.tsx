"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { AdminHeader } from "@/components/admin/admin-header";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { Badge } from "@/components/ui/badge";
import { Search, CheckCircle, X, Clock, Eye, MoreHorizontal } from "lucide-react";
import { toast } from "sonner";

type Status = "pending" | "approved" | "rejected";

const initialAdmissions = [
  { id: 1, studentName: "Arjun Sharma", class: "IX", parentName: "Ramesh Sharma", phone: "9876543210", date: "Apr 16, 2026", status: "pending" as Status },
  { id: 2, studentName: "Priya Patel", class: "VI", parentName: "Suresh Patel", phone: "9876543211", date: "Apr 15, 2026", status: "approved" as Status },
  { id: 3, studentName: "Rahul Meena", class: "X", parentName: "Vijay Meena", phone: "9876543212", date: "Apr 14, 2026", status: "pending" as Status },
  { id: 4, studentName: "Anita Joshi", class: "III", parentName: "Manoj Joshi", phone: "9876543213", date: "Apr 13, 2026", status: "approved" as Status },
  { id: 5, studentName: "Suresh Kumar", class: "VII", parentName: "Dinesh Kumar", phone: "9876543214", date: "Apr 12, 2026", status: "rejected" as Status },
  { id: 6, studentName: "Kavita Singh", class: "VIII", parentName: "Harish Singh", phone: "9876543215", date: "Apr 11, 2026", status: "pending" as Status },
  { id: 7, studentName: "Deepak Yadav", class: "V", parentName: "Bhagwan Yadav", phone: "9876543216", date: "Apr 10, 2026", status: "approved" as Status },
];

const tabs: { key: Status | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "approved", label: "Approved" },
  { key: "rejected", label: "Rejected" },
];

export default function AdminAdmissions() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<Status | "all">("all");
  const [admissions, setAdmissions] = useState(initialAdmissions);

  const filtered = admissions.filter((a) => {
    const matchSearch = a.studentName.toLowerCase().includes(search.toLowerCase()) ||
      a.parentName.toLowerCase().includes(search.toLowerCase());
    const matchTab = activeTab === "all" || a.status === activeTab;
    return matchSearch && matchTab;
  });

  const updateStatus = (id: number, status: Status) => {
    setAdmissions((prev) => prev.map((a) => a.id === id ? { ...a, status } : a));
    toast.success(`Application ${status} successfully`);
  };

  const counts = {
    all: admissions.length,
    pending: admissions.filter((a) => a.status === "pending").length,
    approved: admissions.filter((a) => a.status === "approved").length,
    rejected: admissions.filter((a) => a.status === "rejected").length,
  };

  return (
    <>
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="lg:pl-64 min-h-screen bg-[#F8FAFC]">
        <AdminHeader onMenuClick={() => setSidebarOpen(true)} title="Admissions" />
        <main className="p-4 sm:p-6 space-y-5">
          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Total", value: counts.all, color: "text-blue-600", bg: "bg-blue-50" },
              { label: "Pending", value: counts.pending, color: "text-orange-600", bg: "bg-orange-50" },
              { label: "Approved", value: counts.approved, color: "text-green-600", bg: "bg-green-50" },
              { label: "Rejected", value: counts.rejected, color: "text-red-600", bg: "bg-red-50" },
            ].map((s) => (
              <div key={s.label} className={`${s.bg} rounded-xl p-4 text-center`}>
                <div className={`text-2xl font-black ${s.color}`}>{s.value}</div>
                <div className="text-[#64748B] text-xs font-medium">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex items-center gap-2 bg-white border border-[#E2E8F0] rounded-xl px-3 py-2.5 flex-1">
              <Search className="w-4 h-4 text-[#94A3B8]" />
              <input
                type="text"
                placeholder="Search by student or parent name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 bg-transparent text-sm text-[#0F172A] placeholder:text-[#94A3B8] outline-none"
              />
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                  activeTab === tab.key
                    ? "bg-[#2563EB] text-white shadow-sm"
                    : "bg-white text-[#64748B] border border-[#E2E8F0] hover:bg-blue-50"
                }`}
              >
                {tab.label} ({counts[tab.key]})
              </button>
            ))}
          </div>

          {/* Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                    <th className="text-left px-5 py-3.5 text-[#64748B] font-semibold text-xs uppercase tracking-wider">Student</th>
                    <th className="text-left px-5 py-3.5 text-[#64748B] font-semibold text-xs uppercase tracking-wider">Class</th>
                    <th className="text-left px-5 py-3.5 text-[#64748B] font-semibold text-xs uppercase tracking-wider hidden md:table-cell">Parent</th>
                    <th className="text-left px-5 py-3.5 text-[#64748B] font-semibold text-xs uppercase tracking-wider hidden lg:table-cell">Phone</th>
                    <th className="text-left px-5 py-3.5 text-[#64748B] font-semibold text-xs uppercase tracking-wider hidden sm:table-cell">Date</th>
                    <th className="text-left px-5 py-3.5 text-[#64748B] font-semibold text-xs uppercase tracking-wider">Status</th>
                    <th className="text-left px-5 py-3.5 text-[#64748B] font-semibold text-xs uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((a) => (
                    <tr key={a.id} className="border-b border-[#F1F5F9] hover:bg-[#F8FAFC] transition-colors last:border-0">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#2563EB] to-[#22C55E] flex items-center justify-center text-white text-xs font-bold shrink-0">
                            {a.studentName[0]}
                          </div>
                          <span className="font-semibold text-[#0F172A]">{a.studentName}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full">Class {a.class}</span>
                      </td>
                      <td className="px-5 py-3.5 text-[#64748B] hidden md:table-cell">{a.parentName}</td>
                      <td className="px-5 py-3.5 text-[#64748B] hidden lg:table-cell">{a.phone}</td>
                      <td className="px-5 py-3.5 text-[#94A3B8] text-xs hidden sm:table-cell">{a.date}</td>
                      <td className="px-5 py-3.5">
                        <Badge variant={a.status === "approved" ? "success" : a.status === "rejected" ? "danger" : "warning"}>
                          {a.status === "pending" && <Clock className="w-3 h-3" />}
                          {a.status === "approved" && <CheckCircle className="w-3 h-3" />}
                          {a.status === "rejected" && <X className="w-3 h-3" />}
                          {a.status}
                        </Badge>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex gap-1">
                          {a.status === "pending" && (
                            <>
                              <button
                                onClick={() => updateStatus(a.id, "approved")}
                                className="p-1.5 rounded-lg bg-green-50 text-green-600 hover:bg-green-100 transition-colors"
                                title="Approve"
                              >
                                <CheckCircle className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => updateStatus(a.id, "rejected")}
                                className="p-1.5 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition-colors"
                                title="Reject"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </>
                          )}
                          <button className="p-1.5 rounded-lg text-[#94A3B8] hover:bg-[#F1F5F9] transition-colors">
                            <Eye className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filtered.length === 0 && (
              <div className="text-center py-12 text-[#94A3B8]">No applications found</div>
            )}
          </motion.div>
        </main>
      </div>
    </>
  );
}
