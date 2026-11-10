import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ShieldCheck,
  CheckCircle2,
  Home as HomeIcon,
  Check,
  Clock,
  ArrowRight,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { OrderExperienceProvider } from "@/components/OrderExperienceContext";
import { LandingOrderCta } from "@/components/LandingOrderCta";
import { LandingFaqList } from "@/components/LandingFaqList";
import { JsonLd } from "@/components/JsonLd";
import { PRICING } from "@/lib/pricing";
import { SITE } from "@/lib/site";
import {
  LANGUAGE_LANDINGS,
  LANGUAGE_LANDING_MAP,
} from "@/lib/language-landings";
import { buildServicePageSchema } from "@/lib/schema";

interface LanguagePageProps {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGUAGE_LANDINGS.map((lang) => ({ slug: lang.slug }));
}

export function generateMetadata({ params }: LanguagePageProps): Metadata {
  const config = LANGUAGE_LANDING_MAP[params.slug];
  if (!config) return {};

  return {
    title: config.title,
    description: config.metaDescription,
    alternates: {
      canonical: `/languages/${config.slug}`,
    },
    openGraph: {
      title: config.title,
      description: config.metaDescription,
      url: `/languages/${config.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: config.title,
      description: config.metaDescription,
    },
  };
}

export default function LanguageLandingPage({ params }: LanguagePageProps) {
  const config = LANGUAGE_LANDING_MAP[params.slug];
  if (!config) {
    notFound();
  }

  const jsonLd = buildServicePageSchema({
    name: `Certified ${config.sourceLang} to English Translation`,
    description: config.metaDescription,
    path: `/languages/${config.slug}`,
    serviceType: `${config.sourceLang} Certified Translation`,
    breadcrumbLabel: `${config.shortName} to English`,
    parentBreadcrumb: {
      label: "USCIS Certified Translation",
      path: "/uscis-certified-translation",
    },
    faqs: config.faqs,
    price: PRICING.pricePerPage.toFixed(2),
    unitText: "per 250-word page",
  });

  const prefilledDraft = {
    serviceType: "certified" as const,
    sourceLang: config.sourceLang,
    targetLang: "English",
    pageCount: 1,
  };

  return (
    <OrderExperienceProvider defaultDraft={prefilledDraft}>
      <JsonLd data={jsonLd} />

      <div className="min-h-screen bg-white flex flex-col">
        <Header />

        <main className="flex-1">
          {/* Hero */}
          <section className="bg-gradient-to-b from-slate-50 via-white to-slate-50 border-b border-slate-200 py-12 sm:py-16">
            <div className="max-w-7xl mx-auto px-4">
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 mb-5">
                <Link href="/" className="hover:text-[#173d40] inline-flex items-center gap-1 transition-colors">
                  <HomeIcon className="w-3.5 h-3.5" />
                  Home
                </Link>
                <span>/</span>
                <Link href="/uscis-certified-translation" className="hover:text-[#173d40] transition-colors">
                  Certified Translation
                </Link>
                <span>/</span>
                <span className="text-slate-900 font-semibold">{config.shortName} to English</span>
              </nav>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-xs font-bold uppercase tracking-wide">
                    <img
                      src={`/assets/flags/${config.flagCode}.svg`}
                      alt={config.shortName}
                      className="w-5 h-3.5 object-cover rounded-xs border border-slate-200"
                    />
                    <span>{config.badge}</span>
                  </div>

                  <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                    {config.h1}
                  </h1>

                  <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                    {config.heroSubtitle}
                  </p>

                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-sm text-emerald-950 flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <p>{config.complianceHighlight}</p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <LandingOrderCta
                      label={`Order Now — ${config.shortName} ($${PRICING.pricePerPage.toFixed(2)}/pg)`}
                      draft={prefilledDraft}
                    />
                    <Link
                      href="/wes-academic-translation"
                      className="bg-white border-2 border-[#173d40] text-[#173d40] hover:bg-[#173d40] hover:text-white font-extrabold py-3.5 px-7 rounded-xl inline-flex items-center justify-center gap-2 transition-all text-sm"
                    >
                      WES Academic Translations
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white border-2 border-[#173d40] rounded-2xl p-6 sm:p-8 shadow-xl space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#173d40]">
                        {config.shortName} &rarr; English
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
                      ATA #{SITE.ataMemberNumber}
                    </span>
                  </div>

                  <ul className="space-y-3 text-sm text-slate-700">
                    {[
                      `Native human ${config.shortName} legal & civil linguists`,
                      "Signed 8 CFR § 103.2(b)(3) Certificate of Accuracy",
                      "Digital PDF delivered within 24 hours (12h Rush optional)",
                      "Consistent passport-matched name transliteration",
                      "100% USCIS, NVC, Court & WES Acceptance Guarantee",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" strokeWidth={2.75} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <LandingOrderCta
                    label={`Order ${config.shortName} Translation Now`}
                    draft={prefilledDraft}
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

          {/* Common Documents Section */}
          <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-4">
              <div className="text-center max-w-3xl mx-auto mb-10">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Common {config.shortName} Documents We Certify
                </h2>
                <p className="text-sm sm:text-base text-slate-600 mt-3">
                  Every seal, stamp, registration number, and calendar date is verified by two bilingual specialists before release.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {config.commonDocuments.map((doc) => (
                  <div key={doc.name} className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-2">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-1" />
                      <h3 className="text-base font-bold text-slate-900">{doc.name}</h3>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed pl-6">{doc.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Language FAQs */}
          <section className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200">
            <div className="max-w-4xl mx-auto px-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 text-center mb-8">
                {config.shortName} Translation FAQs
              </h2>
              <LandingFaqList faqs={config.faqs} />
            </div>
          </section>

          {/* Cross-links to other top languages */}
          <section className="py-10 bg-white border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-4 text-center">
              <h2 className="text-base font-extrabold uppercase tracking-wider text-slate-700 mb-4">
                Other Top USCIS Language Corridors
              </h2>
              <div className="flex flex-wrap justify-center gap-2">
                {LANGUAGE_LANDINGS.filter((other) => other.slug !== config.slug).map((other) => (
                  <Link
                    key={other.slug}
                    href={`/languages/${other.slug}`}
                    className="inline-flex items-center gap-2 bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-[#173d40] px-3.5 py-1.5 rounded-full text-xs font-bold text-[#173d40] transition-all"
                  >
                    <img
                      src={`/assets/flags/${other.flagCode}.svg`}
                      alt={other.shortName}
                      className="w-4 h-3 object-cover rounded-2xs"
                    />
                    <span>{other.shortName} to English</span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </OrderExperienceProvider>
  );
}
