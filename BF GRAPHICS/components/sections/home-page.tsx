import { HeroSection } from "@/components/sections/hero-section";
import { ServicesSection } from "@/components/sections/services-section";
import { VideoEditingSection } from "@/components/sections/video-editing-section";
import { PortfolioSection } from "@/components/sections/portfolio-section";
import { ProcessSection } from "@/components/sections/process-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { RequestSection } from "@/components/sections/request-section";
import { Footer } from "@/components/sections/footer";

export function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <VideoEditingSection />
      <PortfolioSection />
      <ProcessSection />
      <TestimonialsSection />
      <RequestSection />
      <Footer />
    </>
  );
}
