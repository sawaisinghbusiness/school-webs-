import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ContactPage } from "@/components/pages/contact-page";

export const metadata: Metadata = {
  title: "Contact Us – Mayur School",
  description: "Get in touch with Mayur School for admissions, enquiries, and more.",
};

export default function Contact() {
  return (
    <>
      <Navbar />
      <main className="pb-16 md:pb-0">
        <ContactPage />
      </main>
      <Footer />
    </>
  );
}
