import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/home/hero";
import { Stats } from "@/components/home/stats";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { AboutSection } from "@/components/home/about-section";
import { GalleryPreview } from "@/components/home/gallery-preview";
import { Testimonials } from "@/components/home/testimonials";
import { CTASection } from "@/components/home/cta-section";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="pb-16 md:pb-0">
        <Hero />
        <Stats />
        <WhyChooseUs />
        <AboutSection />
        <GalleryPreview />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
