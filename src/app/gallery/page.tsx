import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { GalleryPage } from "@/components/pages/gallery-page";

export const metadata: Metadata = {
  title: "Gallery – Mayur School",
  description: "Explore photos from events, sports, academics, and cultural programs at Mayur School.",
};

export default function Gallery() {
  return (
    <>
      <Navbar />
      <main className="pb-16 md:pb-0">
        <GalleryPage />
      </main>
      <Footer />
    </>
  );
}
