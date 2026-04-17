import Link from "next/link";
import { GraduationCap, MapPin, Phone, Mail, Share2, MessageCircle, Video } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg">Mayur School</span>
            </div>
            <p className="text-[#94A3B8] text-sm leading-relaxed mb-5">
              Shaping students with discipline, character, and purpose since 2014.
              RBSE affiliated institution with proven results.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Share2, href: "#" },
                { Icon: MessageCircle, href: "#" },
                { Icon: Video, href: "#" },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#2563EB] flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-[#64748B] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/academics", label: "Academics" },
                { href: "/admissions", label: "Admissions" },
                { href: "/gallery", label: "Gallery" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#94A3B8] hover:text-white text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#2563EB] group-hover:w-2 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Academics */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-[#64748B] mb-4">
              Academics
            </h3>
            <ul className="space-y-2.5">
              {[
                "Primary School (I–V)",
                "Middle School (VI–VIII)",
                "Secondary (IX–X)",
                "RBSE Curriculum",
                "Co-Curricular",
                "Sports & Arts",
              ].map((item) => (
                <li key={item}>
                  <span className="text-[#94A3B8] text-sm flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-[#22C55E]" />
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-[#64748B] mb-4">
              Contact
            </h3>
            <div className="space-y-3.5">
              <div className="flex gap-3">
                <MapPin className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                <p className="text-[#94A3B8] text-sm leading-relaxed">
                  Near Main Market, Rajasthan, India – 302001
                </p>
              </div>
              <div className="flex gap-3">
                <Phone className="w-4 h-4 text-[#2563EB] shrink-0" />
                <a href="tel:+919999999999" className="text-[#94A3B8] hover:text-white text-sm transition-colors">
                  +91 99999 99999
                </a>
              </div>
              <div className="flex gap-3">
                <Mail className="w-4 h-4 text-[#2563EB] shrink-0" />
                <a href="mailto:info@mayurschool.in" className="text-[#94A3B8] hover:text-white text-sm transition-colors">
                  info@mayurschool.in
                </a>
              </div>
            </div>

            {/* Map embed placeholder */}
            <div className="mt-4 rounded-xl overflow-hidden border border-white/10">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.9!2d75.8!3d26.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDU0JzAwLjAiTiA3NcKwNDgnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="120"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="School Location"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[#64748B] text-xs">
            © {new Date().getFullYear()} Mayur School. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/admin" className="text-[#475569] hover:text-[#64748B] text-xs transition-colors">
              Admin Login
            </Link>
            <span className="text-[#2563EB] text-xs font-medium bg-blue-950 px-2.5 py-1 rounded-full">
              RBSE Affiliated
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
