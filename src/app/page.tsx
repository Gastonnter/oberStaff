import { HeroSection } from "@/components/sections/hero-section";
import { WhatWeDoSection } from "@/components/sections/what-we-do-section";
import { HowItWorksSection } from "@/components/sections/how-it-works-section";
import { BenefitsSection } from "@/components/sections/benefits-section";
import { ServicesSection } from "@/components/sections/services-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { CertificationsSection } from "@/components/sections/certifications-section";
import { ContactCTASection } from "@/components/sections/contact-cta-section";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { organizationSchema, serviceSchema } from "@/lib/structured-data";

export default function Home() {
  return (
    <>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      
      <div className="min-h-screen">
        <Navigation />
        <main>
          <HeroSection />
          <WhatWeDoSection />
          <HowItWorksSection />
          <BenefitsSection />
          <ServicesSection />
          <TestimonialsSection />
          <CertificationsSection />
          <ContactCTASection />
        </main>
        <Footer />
      </div>
    </>
  );
}
