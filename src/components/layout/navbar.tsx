"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, GraduationCap, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/academics", label: "Academics" },
  { href: "/admissions", label: "Admissions" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Don't show public navbar on admin routes
  if (pathname.startsWith("/admin")) return null;

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-white/90 backdrop-blur-xl border-b border-[#E2E8F0] shadow-sm"
            : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-18">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col leading-none">
                <span
                  className={cn(
                    "font-bold text-base tracking-tight transition-colors",
                    scrolled ? "text-[#0F172A]" : "text-white"
                  )}
                >
                  Mayur School
                </span>
                <span
                  className={cn(
                    "text-[10px] tracking-widest uppercase transition-colors",
                    scrolled ? "text-[#64748B]" : "text-white/70"
                  )}
                >
                  Est. 2014
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                    pathname === link.href
                      ? scrolled
                        ? "bg-blue-50 text-[#2563EB]"
                        : "bg-white/15 text-white"
                      : scrolled
                      ? "text-[#475569] hover:text-[#2563EB] hover:bg-blue-50"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "flex items-center gap-1.5 text-sm font-medium transition-colors px-3 py-2 rounded-lg",
                  scrolled
                    ? "text-[#22C55E] hover:bg-green-50"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                )}
              >
                <Phone className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <Link href="/admissions">
                <Button size="sm" variant={scrolled ? "primary" : "white"}>
                  Apply Now
                </Button>
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={cn(
                "md:hidden p-2 rounded-lg transition-colors",
                scrolled
                  ? "text-[#0F172A] hover:bg-gray-100"
                  : "text-white hover:bg-white/10"
              )}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-40 bg-white border-b border-[#E2E8F0] shadow-lg md:hidden"
          >
            <nav className="flex flex-col p-4 gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                    pathname === link.href
                      ? "bg-blue-50 text-[#2563EB]"
                      : "text-[#475569] hover:bg-gray-50"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 mt-2 border-t border-[#E2E8F0] flex flex-col gap-2">
                <a
                  href="https://wa.me/919999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium text-[#22C55E] hover:bg-green-50"
                >
                  <Phone className="w-4 h-4" />
                  WhatsApp Enquiry
                </a>
                <Link href="/admissions" onClick={() => setMobileOpen(false)}>
                  <Button className="w-full" size="md">
                    Apply Now
                  </Button>
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-[#E2E8F0] flex items-center justify-around px-2 py-2 safe-area-pb">
        {navLinks.slice(0, 5).map((link) => {
          const icons: Record<string, string> = {
            "/": "🏠",
            "/about": "ℹ️",
            "/academics": "📚",
            "/admissions": "📝",
            "/gallery": "🖼️",
          };
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors text-[10px] font-medium",
                pathname === link.href ? "text-[#2563EB]" : "text-[#94A3B8]"
              )}
            >
              <span className="text-base leading-none">{icons[link.href]}</span>
              <span>{link.label}</span>
            </Link>
          );
        })}
        <Link
          href="/contact"
          className={cn(
            "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors text-[10px] font-medium",
            pathname === "/contact" ? "text-[#2563EB]" : "text-[#94A3B8]"
          )}
        >
          <span className="text-base leading-none">📞</span>
          <span>Contact</span>
        </Link>
      </nav>
    </>
  );
}
