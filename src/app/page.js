import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import BeforeAfterSection from "@/components/sections/BeforeAfterSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main>
      {/* HERO SECTION */}

      <HeroSection />

      {/* ABOUT SECTION */}

      <AboutSection />

      {/* SERVICES SECTION */}

      <ServicesSection />

      {/* BEFORE & AFTER SECTION */}

      <BeforeAfterSection />

      {/* CONTACT SECTION */}

      <ContactSection />
    </main>
  );
}
