import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  CheckCircle2,
  Clock,
  FileCheck2,
  Home as HomeIcon,
  ArrowRight,
  Check,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { OrderExperienceProvider } from "@/components/OrderExperienceContext";
import { LandingOrderCta } from "@/components/LandingOrderCta";
import { LandingFaqList } from "@/components/LandingFaqList";
import { JsonLd } from "@/components/JsonLd";
import { PRICING } from "@/lib/pricing";
import { SITE } from "@/lib/site";
import type { FaqEntry } from "@/lib/faqs";
import { buildServicePageSchema } from "@/lib/schema";
import { LANGUAGE_LANDINGS } from "@/lib/language-landings";

const PAGE_TITLE = `USCIS Certified Translation | 8 CFR § 103.2(b)(3) | $${PRICING.pricePerPage.toFixed(2)}/Page`;
const PAGE_DESCRIPTION = `8 CFR 103.2(b)(3) USCIS certified translation at $${PRICING.pricePerPage.toFixed(2)}/page with 24-hour digital PDF delivery. Birth certificate translation for USCIS, marriage certificates, I-485, N-400, I-130 & urgent USCIS RFE translation.`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "/uscis-certified-translation",
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/uscis-certified-translation",
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

const USCIS_FORMS = [
  {
    code: "I-485",
    title: "Adjustment of Status (Green Card)",
    detail: "Birth certificates, marriage licenses, divorce decrees, and foreign civil records required with your green card packet.",
  },
  {
    code: "I-130",
    title: "Petition for Alien Relative",
    detail: "Family relationship records, Shenasnameh, Tazkira, Nikahnama, and Acta de Matrimonio complying with 8 CFR § 204.2(a)(1)(iii).",
  },
  {
    code: "N-400",
    title: "Application for Naturalization",
    detail: "Marriage history records, foreign court dispositions, and tax/residence documentation needed for U.S. citizenship.",
  },
  {
    code: "USCIS RFE",
    title: "Urgent RFE Response Translation",
    detail: "12-hour Priority Express turnaround for Request for Evidence (RFE) deadlines, NOID responses, asylum & EOIR filings.",
  },
];

const USCIS_FAQS: FaqEntry[] = [
  {
    q: "Does USCIS accept digital PDF translations without notarization or physical mailing?",
    answerText: `Yes. Under federal regulation 8 CFR § 103.2(b)(3), USCIS accepts electronic/printed PDF copies of certified translations bearing a signed translator Certificate of Accuracy. USCIS does not require notarization or expensive hard-copy shipping — saving you both time and $30+ in unnecessary fees.`,
  },
  {
    q: "What is included in your 8 CFR § 103.2(b)(3) Certificate of Translation Accuracy?",
    answerText: `Every order includes a complete, word-for-word translation mirroring the stamps, tables, and seals of your original document, paired with an official Certificate of Translation Accuracy signed on corporate letterhead with ATA Corporate Member #${SITE.ataMemberNumber} credentials attesting to fluency and completeness.`,
  },
  {
    q: "How much is a birth certificate or marriage certificate translation for USCIS?",
    answerText: `Certified translations cost $${PRICING.pricePerPage.toFixed(2)} per page (up to 250 words per page) with 24-hour digital PDF delivery included. Standard single-page birth certificates and marriage certificates almost always qualify as 1 page ($${PRICING.pricePerPage.toFixed(2)} total).`,
  },
  {
    q: "How fast can you deliver an urgent USCIS RFE response translation?",
    answerText: `Standard delivery is within 24 hours. For urgent USCIS Request for Evidence (RFE) deadlines, select 12-Hour Priority Express Rush (+$${PRICING.rushFee.toFixed(2)}) during checkout.`,
  },
];

export default function UscisCertifiedTranslationPage() {
  const jsonLd = buildServicePageSchema({
    name: "USCIS Certified Document Translation Services",
    description: PAGE_DESCRIPTION,
    path: "/uscis-certified-translation",
    serviceType: "USCIS Certified Translation",
    breadcrumbLabel: "USCIS Certified Translation",
    faqs: USCIS_FAQS,
    price: PRICING.pricePerPage.toFixed(2),
    unitText: "per 250-word page",
  });

  return (
    <OrderExperienceProvider defaultDraft={{ serviceType: "certified", pageCount: 1, targetLang: "English" }}>
      <JsonLd data={jsonLd} />

      <div className="min-h-screen bg-white flex flex-col">
        <Header />

        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-b from-slate-50 via-white to-slate-50 border-b border-slate-200 py-12 sm:py-16">
            <div className="max-w-7xl mx-auto px-4">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-5">
                <Link href="/" className="hover:text-[#173d40] inline-flex items-center gap-1 transition-colors">
                  <HomeIcon className="w-3.5 h-3.5" />
                  Home
                </Link>
                <span>/</span>
                <span className="text-slate-900 font-semibold">USCIS Certified Translation</span>
              </nav>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-xs font-bold uppercase tracking-wide">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    8 CFR § 103.2(b)(3) Compliant • ATA Member #{SITE.ataMemberNumber}
                  </span>

                  <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                    USCIS Certified Translation — 100% Acceptance Guaranteed
                  </h1>

                  <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                    Official human translations of birth certificates, marriage certificates, and immigration records for{" "}
                    <strong className="text-slate-900">I-485, N-400, I-130, and USCIS RFE responses</strong> at just{" "}
                    <strong className="text-[#173d40]">${PRICING.pricePerPage.toFixed(2)}/page</strong> with 24-hour digital PDF delivery.
                  </p>

                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-sm text-emerald-950 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong>No Notarization or Physical Mail Needed for USCIS:</strong>{" "}
                      USCIS officially accepts printed or electronic digital PDF copies of our signed Certificate of Translation Accuracy — no costly notarization or mail delays required.
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <LandingOrderCta
                      label={`Start USCIS Certified Order ($${PRICING.pricePerPage.toFixed(2)}/pg)`}
                      draft={{ serviceType: "certified", pageCount: 1, targetLang: "English" }}
                    />
                    <Link
                      href="/immigration-law-firms"
                      className="bg-white border-2 border-[#173d40] text-[#173d40] hover:bg-[#173d40] hover:text-white font-extrabold py-3.5 px-7 rounded-xl inline-flex items-center justify-center gap-2 transition-all text-sm"
                    >
                      For Immigration Law Firms
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* Pricing & Included Highlights Card */}
                <div className="lg:col-span-5 bg-white border-2 border-[#173d40] rounded-2xl p-6 sm:p-8 shadow-xl space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#173d40]">
                        Flat-Rate Certified Package
                      </span>
                      <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-lg font-bold text-slate-400 line-through">
                          ${PRICING.listPricePerPage.toFixed(2)}
                        </span>
                        <span className="text-4xl font-extrabold text-[#173d40]">
                          ${PRICING.pricePerPage.toFixed(2)}
                        </span>
                        <span className="text-sm text-slate-500 font-semibold">/ page</span>
                      </div>
                    </div>
                    <span className="text-xs font-extrabold bg-[#f59e0b] text-slate-950 px-3 py-1 rounded-full">
                      Save 20%
                    </span>
                  </div>

                  <ul className="space-y-3 text-sm text-slate-700">
                    {[
                      "Signed 8 CFR § 103.2(b)(3) Certificate of Accuracy",
                      "Digital PDF delivered within 24 hours",
                      "12-Hour Express Rush available for USCIS RFEs (+$14.95)",
                      "100% Human native translators in 65+ languages",
                      "Free revisions & 100% USCIS Acceptance Money-Back Guarantee",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" strokeWidth={2.75} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <LandingOrderCta
                    label="Upload & Start Order Now"
                    draft={{ serviceType: "certified", pageCount: 1, targetLang: "English" }}
                    className="w-full"
                  />

                  <p className="text-xs text-center text-slate-500 flex items-center justify-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#173d40]" />
                    24-Hour Digital PDF Delivery • Physical Mail Optional
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Supported USCIS Petitions */}
          <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-4">
              <div className="text-center max-w-3xl mx-auto mb-10">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Certified Translations Prepared for Every USCIS Form
                </h2>
                <p className="text-sm sm:text-base text-slate-600 mt-3">
                  Every vital record is translated line-by-line with stamps, seals, and marginal annotations clearly preserved for USCIS officers.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {USCIS_FORMS.map((form) => (
                  <div key={form.code} className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-2.5">
                    <span className="inline-block text-xs font-extrabold text-[#173d40] bg-teal-50 border border-teal-200 px-2.5 py-0.5 rounded">
                      {form.code}
                    </span>
                    <h3 className="text-base font-bold text-slate-900">{form.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{form.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Top Language Corridors */}
          <section className="py-12 bg-slate-50 border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-4 text-center">
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-3">
                Explore Language-Specific USCIS Translation Guides
              </h2>
              <p className="text-sm text-slate-600 mb-6">
                Select your source language for document-specific checklists (Shenasnameh, Tazkira, Nikahnama, Acta de Nacimiento):
              </p>
              <div className="flex flex-wrap justify-center gap-2.5">
                {LANGUAGE_LANDINGS.map((lang) => (
                  <Link
                    key={lang.slug}
                    href={`/languages/${lang.slug}`}
                    className="inline-flex items-center gap-2 bg-white hover:bg-teal-50 border border-slate-200 hover:border-[#173d40] px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-[#173d40] shadow-2xs transition-all"
                  >
                    <FileCheck2 className="w-3.5 h-3.5" />
                    <span>{lang.shortName} to English</span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* FAQs */}
          <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
            <div className="max-w-4xl mx-auto px-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 text-center mb-8">
                USCIS Translation FAQs (8 CFR § 103.2(b)(3))
              </h2>
              <LandingFaqList faqs={USCIS_FAQS} />
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </OrderExperienceProvider>
  );
}
