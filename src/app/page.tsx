import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { WhyHireMeSection } from "@/components/sections/WhyHireMeSection";
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col">
        <HeroSection />
        <ServicesSection />
        <ExperienceSection />
        <WhyHireMeSection />
        <CaseStudiesSection />
      </main>
      <Footer />
    </>
  );
}
