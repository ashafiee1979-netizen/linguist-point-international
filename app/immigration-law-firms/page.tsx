import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Scale,
  CheckCircle2,
  Home as HomeIcon,
  FileSpreadsheet,
  ShieldCheck,
  Clock,
  ArrowRight,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { EnterpriseProposal } from "@/components/EnterpriseProposal";
import { OrderExperienceProvider } from "@/components/OrderExperienceContext";
import { LandingOrderCta } from "@/components/LandingOrderCta";
import { LandingFaqList } from "@/components/LandingFaqList";
import { JsonLd } from "@/components/JsonLd";
import { PRICING } from "@/lib/pricing";
import { SITE } from "@/lib/site";
import type { FaqEntry } from "@/lib/faqs";
import { buildServicePageSchema } from "@/lib/schema";

const PAGE_TITLE = `Translation Services for Immigration Law Firms | Net-30 & Bulk USCIS | ${SITE.name}`;
const PAGE_DESCRIPTION = `Dedicated translation services for immigration law firms and attorneys. Bulk USCIS certified translation, urgent 12-hour RFE response translation, Net-30 consolidated billing, white-label delivery, and VRI & OPI interpretation via PUL partners.`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "/immigration-law-firms",
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/immigration-law-firms",
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

const ATTORNEY_BENEFITS = [
  {
    icon: Clock,
    title: "12-Hour RFE & Asylum Deadline SLA",
    detail: "Priority RFE response translation, EOIR court exhibit packets, and asylum evidence with dedicated project manager oversight.",
  },
  {
    icon: FileSpreadsheet,
    title: "Monthly Consolidated Net-30 Invoicing",
    detail: "Eliminate per-order card authorizations. Receive itemized client-matter billing statements aligned to your firm's trust accounting.",
  },
  {
    icon: ShieldCheck,
    title: "Bilateral NDAs & White-Label Delivery",
    detail: "8 CFR § 103.2(b)(3) Certificates of Accuracy formatted cleanly for your firm's I-485, I-130, N-400, EB-5, and SIV case packets.",
  },
];

const LAW_FIRM_FAQS: FaqEntry[] = [
  {
    q: "How do law firm partner accounts and Net-30 billing work?",
    answerText:
      "Qualifying immigration law firms and legal aid organizations receive tiered volume discounts (up to 30% off standard rates), dedicated batch intake, and consolidated monthly Net-30 invoicing indexed by client file or A-number.",
  },
  {
    q: "Can you expedite urgent RFE response translations and EOIR immigration court exhibits?",
    answerText:
      "Yes. Partner firms get priority routing for 12-hour RFE response translation turnarounds across 65+ languages including Spanish, Persian (Farsi), Dari, Pashto, Urdu, Arabic, and Ukrainian.",
  },
  {
    q: "Do you also support Video Remote Interpreting (VRI) and Over-the-Phone Interpreting (OPI)?",
    answerText:
      "Yes. Through our parent entities PUL Global Partners and PUL Consulting Services, partner law firms can schedule qualified VRI & OPI interpretation for client intakes, USCIS interviews, and asylum preparation.",
  },
];

export default function ImmigrationLawFirmsPage() {
  const jsonLd = buildServicePageSchema({
    name: "Translation Services for Immigration Law Firms",
    description: PAGE_DESCRIPTION,
    path: "/immigration-law-firms",
    serviceType: "Legal & Immigration Law Firm Translation Partner",
    breadcrumbLabel: "For Immigration Law Firms",
    faqs: LAW_FIRM_FAQS,
    price: PRICING.pricePerPage.toFixed(2),
    unitText: "per page (volume discounts available)",
  });

  return (
    <OrderExperienceProvider defaultDraft={{ serviceType: "certified", pageCount: 1, targetLang: "English" }}>
      <JsonLd data={jsonLd} />

      <div className="min-h-screen bg-white flex flex-col">
        <Header />

        <main className="flex-1">
          <section className="bg-gradient-to-b from-slate-50 via-white to-slate-50 border-b border-slate-200 py-12 sm:py-16">
            <div className="max-w-7xl mx-auto px-4">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-5">
                <Link href="/" className="hover:text-[#173d40] inline-flex items-center gap-1 transition-colors">
                  <HomeIcon className="w-3.5 h-3.5" />
                  Home
                </Link>
                <span>/</span>
                <span className="text-slate-900 font-semibold">For Immigration Law Firms</span>
              </nav>

              <div className="max-w-4xl space-y-5">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-xs font-bold uppercase tracking-wide">
                  <Scale className="w-4 h-4 text-[#173d40]" />
                  Immigration Attorney Translation Partner • ATA Member #{SITE.ataMemberNumber}
                </span>

                <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  Translation Services for Immigration Law Firms &amp; Legal Practices
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                  Scale your caseload with an <strong className="text-slate-900">immigration attorney translation partner</strong> engineered for{" "}
                  <strong className="text-slate-900">bulk USCIS certified translation</strong>, rapid 12-hour{" "}
                  <strong className="text-slate-900">RFE response translation</strong>, Net-30 consolidated billing, and VRI &amp; OPI interpretation via our parent institutional network.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <a
                    href="#enterprise-proposal"
                    className="bg-[#173d40] hover:bg-[#123032] text-white font-extrabold py-3.5 px-7 rounded-xl inline-flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg text-sm"
                  >
                    <span>Apply for Law Firm Net-30 &amp; Volume Rates</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <LandingOrderCta
                    label={`Single Client File ($${PRICING.pricePerPage.toFixed(2)}/pg)`}
                    draft={{ serviceType: "certified", pageCount: 1, targetLang: "English" }}
                    variant="outline"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                {ATTORNEY_BENEFITS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
                      <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-[#173d40] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h2 className="text-base sm:text-lg font-bold text-slate-900">{item.title}</h2>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Direct Route to Enterprise Proposal / Law Firm Partner Intake */}
          <EnterpriseProposal />

          {/* Law Firm FAQs */}
          <section className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200">
            <div className="max-w-4xl mx-auto px-4">
              <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 mb-8 flex items-start gap-3 text-sm text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>
                  Looking for a standalone certified translation right now? View our{" "}
                  <Link href="/uscis-certified-translation" className="font-bold text-[#173d40] underline">
                    USCIS Certified Translation Guide (${PRICING.pricePerPage.toFixed(2)}/page)
                  </Link>
                  .
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 text-center mb-8">
                Law Firm Partner FAQs
              </h2>
              <LandingFaqList faqs={LAW_FIRM_FAQS} />
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </OrderExperienceProvider>
  );
}
