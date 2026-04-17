import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { AdmissionsPage } from "@/components/pages/admissions-page";

export const metadata: Metadata = {
  title: "Admissions 2026 – Mayur School",
  description: "Apply for admission to Mayur School for session 2026–27. Limited seats available.",
};

export default function Admissions() {
  return (
    <>
      <Navbar />
      <main className="pb-16 md:pb-0">
        <AdmissionsPage />
      </main>
      <Footer />
    </>
  );
}
