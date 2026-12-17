import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { BlogSection } from "@/components/sections/BlogSection";
import { CompanySection } from "@/components/sections/CompanySection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PartnersSection } from "@/components/sections/PartnersSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="home">
        <HeroSection />
        <ServicesSection />
        <WhyChooseUsSection />
        <CompanySection />
        <PartnersSection />
        <TestimonialsSection />
        <BlogSection />
        <ContactSection />
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
