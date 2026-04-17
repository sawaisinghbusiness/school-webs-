"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { AdminHeader } from "@/components/admin/admin-header";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { Badge } from "@/components/ui/badge";
import { Search, UserPlus, Download, Filter, MoreHorizontal, ChevronLeft, ChevronRight } from "lucide-react";

const students = [
  { id: 1, name: "Arjun Sharma", class: "IX", roll: "901", parent: "Ramesh Sharma", phone: "9876543210", status: "active", joined: "Apr 2024" },
  { id: 2, name: "Priya Patel", class: "VI", roll: "601", parent: "Suresh Patel", phone: "9876543211", status: "active", joined: "Apr 2024" },
  { id: 3, name: "Rahul Meena", class: "X", roll: "1001", parent: "Vijay Meena", phone: "9876543212", status: "active", joined: "Mar 2024" },
  { id: 4, name: "Anita Joshi", class: "III", roll: "301", parent: "Manoj Joshi", phone: "9876543213", status: "active", joined: "Apr 2024" },
  { id: 5, name: "Suresh Kumar", class: "VII", roll: "701", parent: "Dinesh Kumar", phone: "9876543214", status: "inactive", joined: "Jan 2024" },
  { id: 6, name: "Kavita Singh", class: "VIII", roll: "801", parent: "Harish Singh", phone: "9876543215", status: "active", joined: "Apr 2023" },
  { id: 7, name: "Deepak Yadav", class: "V", roll: "501", parent: "Bhagwan Yadav", phone: "9876543216", status: "active", joined: "Apr 2023" },
  { id: 8, name: "Sunita Verma", class: "IX", roll: "902", parent: "Sanjay Verma", phone: "9876543217", status: "active", joined: "Apr 2024" },
];

export default function AdminStudents() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [filterClass, setFilterClass] = useState("All");

  const filtered = students.filter((s) => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.roll.includes(search) ||
      s.parent.toLowerCase().includes(search.toLowerCase());
    const matchClass = filterClass === "All" || s.class === filterClass;
    return matchSearch && matchClass;
  });

  return (
    <>
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="lg:pl-64 min-h-screen bg-[#F8FAFC]">
        <AdminHeader onMenuClick={() => setSidebarOpen(true)} title="Students" />
        <main className="p-4 sm:p-6 space-y-5">
          {/* Toolbar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <div className="flex items-center gap-2 bg-white border border-[#E2E8F0] rounded-xl px-3 py-2.5 flex-1">
              <Search className="w-4 h-4 text-[#94A3B8]" />
              <input
                type="text"
                placeholder="Search by name, roll, parent..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 bg-transparent text-sm text-[#0F172A] placeholder:text-[#94A3B8] outline-none"
              />
            </div>
            <div className="flex gap-2">
              <div className="flex items-center gap-2 bg-white border border-[#E2E8F0] rounded-xl px-3 py-2.5">
                <Filter className="w-4 h-4 text-[#64748B]" />
                <select
                  className="bg-transparent text-sm text-[#0F172A] outline-none"
                  value={filterClass}
                  onChange={(e) => setFilterClass(e.target.value)}
                >
                  <option value="All">All Classes</option>
                  {["I","II","III","IV","V","VI","VII","VIII","IX","X"].map(c => (
                    <option key={c} value={c}>Class {c}</option>
                  ))}
                </select>
              </div>
              <button className="flex items-center gap-2 bg-[#2563EB] text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#1D4ED8] transition-colors">
                <UserPlus className="w-4 h-4" />
                <span className="hidden sm:inline">Add Student</span>
              </button>
              <button className="p-2.5 bg-white border border-[#E2E8F0] rounded-xl text-[#64748B] hover:bg-[#F8FAFC] transition-colors">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Total Students", value: students.length, color: "text-blue-600" },
              { label: "Active", value: students.filter(s => s.status === "active").length, color: "text-green-600" },
              { label: "Inactive", value: students.filter(s => s.status === "inactive").length, color: "text-orange-600" },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-xl border border-[#E2E8F0] p-4 text-center">
                <div className={`text-2xl font-black ${s.color}`}>{s.value}</div>
                <div className="text-[#64748B] text-xs font-medium">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                    <th className="text-left px-5 py-3.5 text-[#64748B] font-semibold text-xs uppercase tracking-wider">#</th>
                    <th className="text-left px-5 py-3.5 text-[#64748B] font-semibold text-xs uppercase tracking-wider">Student</th>
                    <th className="text-left px-5 py-3.5 text-[#64748B] font-semibold text-xs uppercase tracking-wider">Class</th>
                    <th className="text-left px-5 py-3.5 text-[#64748B] font-semibold text-xs uppercase tracking-wider hidden md:table-cell">Parent</th>
                    <th className="text-left px-5 py-3.5 text-[#64748B] font-semibold text-xs uppercase tracking-wider hidden lg:table-cell">Phone</th>
                    <th className="text-left px-5 py-3.5 text-[#64748B] font-semibold text-xs uppercase tracking-wider">Status</th>
                    <th className="text-left px-5 py-3.5 text-[#64748B] font-semibold text-xs uppercase tracking-wider"></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((student, i) => (
                    <tr key={student.id} className="border-b border-[#F1F5F9] hover:bg-[#F8FAFC] transition-colors last:border-0">
                      <td className="px-5 py-3.5 text-[#94A3B8] text-xs">{student.roll}</td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#2563EB] to-[#22C55E] flex items-center justify-center text-white text-xs font-bold shrink-0">
                            {student.name[0]}
                          </div>
                          <span className="font-semibold text-[#0F172A]">{student.name}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full">Class {student.class}</span>
                      </td>
                      <td className="px-5 py-3.5 text-[#64748B] hidden md:table-cell">{student.parent}</td>
                      <td className="px-5 py-3.5 text-[#64748B] hidden lg:table-cell">{student.phone}</td>
                      <td className="px-5 py-3.5">
                        <Badge variant={student.status === "active" ? "success" : "warning"}>
                          {student.status}
                        </Badge>
                      </td>
                      <td className="px-5 py-3.5">
                        <button className="p-1.5 rounded-lg text-[#94A3B8] hover:bg-[#F1F5F9] transition-colors">
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filtered.length === 0 && (
              <div className="text-center py-12 text-[#94A3B8]">No students found</div>
            )}
            {/* Pagination */}
            <div className="flex items-center justify-between px-5 py-3.5 border-t border-[#E2E8F0] bg-[#F8FAFC]">
              <p className="text-[#64748B] text-xs">{filtered.length} of {students.length} students</p>
              <div className="flex gap-1">
                <button className="p-1.5 rounded-lg border border-[#E2E8F0] bg-white text-[#64748B] hover:bg-[#F1F5F9] transition-colors">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button className="px-3 py-1.5 rounded-lg bg-[#2563EB] text-white text-xs font-semibold">1</button>
                <button className="p-1.5 rounded-lg border border-[#E2E8F0] bg-white text-[#64748B] hover:bg-[#F1F5F9] transition-colors">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </main>
      </div>
    </>
  );
}
