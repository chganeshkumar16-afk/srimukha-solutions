import { Footer } from "../components/Footer";
import { HeroSection } from "../components/HeroSection";
import { PortfolioSection } from "../components/PortfolioSection";
import { ServicesPreview } from "../components/ServicesPreview";
import { SolutionPath } from "../components/SolutionPath";
import { TestimonialsCarousel } from "../components/TestimonialsCarousel";

export function HomePage() {
  return (
    <>
      <HeroSection />
      <PortfolioSection />
      <SolutionPath />
      <ServicesPreview />
      <TestimonialsCarousel />
      <Footer />
    </>
  );
}
