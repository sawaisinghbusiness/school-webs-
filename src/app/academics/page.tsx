import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { AcademicsPage } from "@/components/pages/academics-page";

export const metadata: Metadata = {
  title: "Academics – Mayur School",
  description: "Explore our academic programs, curriculum, and co-curricular activities at Mayur School.",
};

export default function Academics() {
  return (
    <>
      <Navbar />
      <main className="pb-16 md:pb-0">
        <AcademicsPage />
      </main>
      <Footer />
    </>
  );
}
