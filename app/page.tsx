import React from "react";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { LanguageRibbon } from "@/components/LanguageRibbon";
import { HeroCalculator } from "@/components/HeroCalculator";
import { TrustBar } from "@/components/TrustBar";
import { ServicesSection } from "@/components/ServicesSection";
import { HowItWorks } from "@/components/HowItWorks";
import { LanguageLookup } from "@/components/LanguageLookup";
import { IndustriesSection } from "@/components/IndustriesSection";
import { StatutorySection } from "@/components/StatutorySection";
import { EnterpriseHeritage } from "@/components/EnterpriseHeritage";
import { EnterpriseProposal } from "@/components/EnterpriseProposal";
import { ReviewSection } from "@/components/ReviewSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { OrderExperienceProvider } from "@/components/OrderExperienceContext";
import { HomeClosingCta } from "@/components/HomeClosingCta";
import { JsonLd } from "@/components/JsonLd";
import { HOME_FAQS } from "@/lib/faqs";
import { buildOrganizationSchema, buildFaqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  const organizationSchema = buildOrganizationSchema();
  const faqSchema = buildFaqSchema(HOME_FAQS);

  return (
    <OrderExperienceProvider>
      <JsonLd data={organizationSchema} />
      <JsonLd data={faqSchema} />

      <main className="min-h-screen flex flex-col bg-white w-full">
        {/* 1. Header & Top Announcement */}
        <Header />

        {/* 2. Global Languages Ribbon */}
        <LanguageRibbon />

        {/* 3. Hero & Instant Order Calculator */}
        <HeroCalculator />

        {/* 4. Trust Bar */}
        <TrustBar />

        {/* 5. Services & Transparent Pricing */}
        <ServicesSection />

        {/* 6. How It Works (3 Steps) */}
        <HowItWorks />

        {/* 7. Client Feedback & Case Studies */}
        <ReviewSection />

        {/* 8. Language Availability Lookup */}
        <LanguageLookup />

        {/* 9. Specialized Industry Solutions */}
        <IndustriesSection />

        {/* 10. ATA Accreditation & Statutory Recognition */}
        <StatutorySection />

        {/* 11. Enterprise Multilateral Heritage (PUL & Key Logos) */}
        <EnterpriseHeritage />

        {/* 12. Enterprise RFP & Volume Proposal */}
        <EnterpriseProposal />

        {/* 13. Comprehensive Clarity & Legal Compliance FAQ */}
        <FaqSection />

        {/* 14. Conversion Strip */}
        <HomeClosingCta />

        {/* 15. Footer */}
        <Footer />
      </main>
    </OrderExperienceProvider>
  );
}
