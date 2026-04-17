import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Mayur School – Discipline • Character • Progress",
  description:
    "Mayur School is a premier RBSE-affiliated institution shaping students with discipline, character, and purpose. Admissions open 2026.",
  keywords: ["Mayur School", "RBSE", "school admissions", "education", "Rajasthan"],
  openGraph: {
    title: "Mayur School – Discipline • Character • Progress",
    description: "We shape students who grow stronger every day.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="font-[var(--font-poppins)] min-h-screen bg-[#F8FAFC]">
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
