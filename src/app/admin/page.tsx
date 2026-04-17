"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { AdminHeader } from "@/components/admin/admin-header";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import {
  Users,
  ClipboardList,
  Clock,
  GraduationCap,
  TrendingUp,
  Bell,
  Image,
  UserPlus,
  AlertCircle,
  CheckCircle,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";

const topStats = [
  {
    label: "Total Students",
    value: "512",
    change: "+8 this month",
    positive: true,
    icon: Users,
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-100",
  },
  {
    label: "Monthly Admissions",
    value: "24",
    change: "+5 this week",
    positive: true,
    icon: TrendingUp,
    color: "text-green-600",
    bg: "bg-green-50",
    border: "border-green-100",
  },
  {
    label: "Pending Applications",
    value: "7",
    change: "Needs review",
    positive: false,
    icon: Clock,
    color: "text-orange-600",
    bg: "bg-orange-50",
    border: "border-orange-100",
  },
  {
    label: "Total Teachers",
    value: "32",
    change: "2 new this year",
    positive: true,
    icon: GraduationCap,
    color: "text-purple-600",
    bg: "bg-purple-50",
    border: "border-purple-100",
  },
];

const recentAdmissions = [
  { name: "Arjun Sharma", class: "IX", date: "Apr 16", status: "approved" },
  { name: "Priya Patel", class: "VI", date: "Apr 15", status: "pending" },
  { name: "Rahul Meena", class: "X", date: "Apr 14", status: "approved" },
  { name: "Anita Joshi", class: "III", date: "Apr 13", status: "pending" },
  { name: "Suresh Kumar", class: "VII", date: "Apr 12", status: "rejected" },
];

const recentNotices = [
  { title: "Annual Sports Day – April 25", date: "Apr 15", type: "Event" },
  { title: "Parent-Teacher Meeting", date: "Apr 13", type: "Meeting" },
  { title: "Exam Schedule Released", date: "Apr 10", type: "Academic" },
];

const quickActions = [
  { label: "Add Notice", icon: Bell, href: "/admin/notices", color: "bg-blue-500" },
  { label: "Add Student", icon: UserPlus, href: "/admin/students", color: "bg-green-500" },
  { label: "Upload Photos", icon: Image, href: "/admin/gallery", color: "bg-purple-500" },
  { label: "Admissions", icon: ClipboardList, href: "/admin/admissions", color: "bg-orange-500" },
];

const statusColors: Record<string, string> = {
  approved: "bg-green-100 text-green-700",
  pending: "bg-yellow-100 text-yellow-700",
  rejected: "bg-red-100 text-red-700",
};

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="lg:pl-64 min-h-screen bg-[#F8FAFC]">
        <AdminHeader onMenuClick={() => setSidebarOpen(true)} title="Dashboard" />

        <main className="p-4 sm:p-6 space-y-6">
          {/* Alerts */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-orange-50 border border-orange-200 rounded-xl px-4 py-3 flex items-center gap-3"
          >
            <AlertCircle className="w-4 h-4 text-orange-500 shrink-0" />
            <p className="text-orange-700 text-sm font-medium">
              7 pending admission applications need your review.
            </p>
            <Link href="/admin/admissions" className="ml-auto text-orange-600 text-xs font-bold hover:underline flex items-center gap-1">
              Review <ChevronRight className="w-3 h-3" />
            </Link>
          </motion.div>

          {/* Top Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {topStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className={`bg-white rounded-2xl p-5 border ${stat.border} hover:shadow-sm transition-shadow`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                </div>
                <div className={`text-2xl font-black ${stat.color} mb-0.5`}>{stat.value}</div>
                <div className="text-[#0F172A] text-xs font-semibold mb-1">{stat.label}</div>
                <div className={`text-xs font-medium ${stat.positive ? "text-green-600" : "text-orange-600"}`}>
                  {stat.change}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl border border-[#E2E8F0] p-5"
          >
            <h2 className="font-bold text-[#0F172A] mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {quickActions.map((action) => (
                <Link
                  key={action.label}
                  href={action.href}
                  className="flex flex-col items-center gap-2 p-4 rounded-xl bg-[#F8FAFC] hover:bg-blue-50 hover:border-blue-100 border border-transparent transition-all text-center group"
                >
                  <div className={`w-10 h-10 rounded-xl ${action.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <action.icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-[#0F172A] text-xs font-semibold">{action.label}</span>
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Recent Activity */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Recent Admissions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden"
            >
              <div className="flex items-center justify-between p-5 border-b border-[#E2E8F0]">
                <h2 className="font-bold text-[#0F172A]">Recent Admissions</h2>
                <Link href="/admin/admissions" className="text-[#2563EB] text-xs font-semibold hover:underline">
                  View all
                </Link>
              </div>
              <div>
                {recentAdmissions.map((a, i) => (
                  <div key={i} className="flex items-center gap-3 px-5 py-3.5 border-b border-[#F1F5F9] last:border-0 hover:bg-[#F8FAFC] transition-colors">
                    <div className="w-8 h-8 rounded-full bg-[#2563EB] flex items-center justify-center text-white text-xs font-bold shrink-0">
                      {a.name[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-[#0F172A] text-sm truncate">{a.name}</p>
                      <p className="text-[#94A3B8] text-xs">Class {a.class} • {a.date}</p>
                    </div>
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium capitalize ${statusColors[a.status]}`}>
                      {a.status}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Recent Notices */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden"
            >
              <div className="flex items-center justify-between p-5 border-b border-[#E2E8F0]">
                <h2 className="font-bold text-[#0F172A]">Recent Notices</h2>
                <Link href="/admin/notices" className="text-[#2563EB] text-xs font-semibold hover:underline">
                  Manage
                </Link>
              </div>
              <div>
                {recentNotices.map((n, i) => (
                  <div key={i} className="flex items-center gap-3 px-5 py-3.5 border-b border-[#F1F5F9] last:border-0 hover:bg-[#F8FAFC] transition-colors">
                    <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                      <Bell className="w-4 h-4 text-[#2563EB]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-[#0F172A] text-sm truncate">{n.title}</p>
                      <p className="text-[#94A3B8] text-xs">{n.date}</p>
                    </div>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 font-medium">
                      {n.type}
                    </span>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-[#E2E8F0]">
                <Link href="/admin/notices">
                  <button className="w-full bg-[#F8FAFC] hover:bg-blue-50 border border-[#E2E8F0] text-[#2563EB] text-sm font-semibold py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2">
                    <Bell className="w-4 h-4" />
                    Add New Notice
                  </button>
                </Link>
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    </>
  );
}
