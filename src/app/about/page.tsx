import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { AboutPage } from "@/components/pages/about-page";

export const metadata: Metadata = {
  title: "About Us – Mayur School",
  description: "Learn about Mayur School's mission, values, faculty, and the philosophy that shapes every student.",
};

export default function About() {
  return (
    <>
      <Navbar />
      <main className="pb-16 md:pb-0">
        <AboutPage />
      </main>
      <Footer />
    </>
  );
}
