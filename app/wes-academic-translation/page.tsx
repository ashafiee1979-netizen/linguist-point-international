import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  GraduationCap,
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
import type { FaqEntry } from "@/lib/faqs";
import { buildServicePageSchema } from "@/lib/schema";

const PAGE_TITLE = `WES Certified Translation | Academic Transcript & Diploma Translation | $${PRICING.pricePerPage.toFixed(2)}/Page`;
const PAGE_DESCRIPTION = `WES certified translation, ECE translation, and NACES credential evaluation translation at $${PRICING.pricePerPage.toFixed(2)}/page in 24 hours. Exact format-matched academic transcript and diploma translations approved by universities and state licensing boards.`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "/wes-academic-translation",
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/wes-academic-translation",
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

const EVALUATORS = [
  {
    name: "WES (World Education Services)",
    detail: "Exact course-by-course transcript tables, grading scales, credit hours, and institutional stamps formatted for WES digital upload.",
  },
  {
    name: "ECE (Educational Credential Evaluators)",
    detail: "Certified word-for-word translations of university diplomas, degree supplements, and secondary certificates accepted by ECE.",
  },
  {
    name: "NACES Member Evaluators & State Boards",
    detail: "Format-matched academic translations accepted by Josef Silny, SpanTran, IERF, ECFMG, CGFNS, and U.S. graduate admissions.",
  },
];

const WES_FAQS: FaqEntry[] = [
  {
    q: "Are your academic transcript and diploma translations accepted by WES and ECE?",
    answerText:
      "Yes. All certified academic translations are performed line-by-line by human subject-matter translators, faithfully preserving course titles, original numerical/letter grades, credits, and university stamps on signed corporate letterhead accepted by WES, ECE, and all NACES-member agencies.",
  },
  {
    q: "Do you convert foreign grades or GPA scores to the U.S. 4.0 scale?",
    answerText:
      "No — per WES, ECE, and ATA guidelines, certified translators are prohibited from converting grades or interpreting foreign degrees. We translate your grading scales and academic terms literally so authorized credential evaluation services (like WES or ECE) can issue the official U.S. equivalency report.",
  },
  {
    q: "How much does a WES certified transcript or diploma translation cost?",
    answerText: `Certified academic translations cost $${PRICING.pricePerPage.toFixed(2)} per 250-word page with 24-hour digital PDF delivery included. A standard 1-page diploma costs $${PRICING.pricePerPage.toFixed(2)}, and dense multi-column transcripts are priced accurately at 250 words per page.`,
  },
  {
    q: "Can I submit a digital PDF translation to WES or university admissions?",
    answerText:
      "Yes. WES, ECE, and virtually all U.S. universities accept our signed, tamper-evident high-resolution PDF translation directly through their online portals.",
  },
];

export default function WesAcademicTranslationPage() {
  const jsonLd = buildServicePageSchema({
    name: "WES & NACES Academic Transcript Certified Translation",
    description: PAGE_DESCRIPTION,
    path: "/wes-academic-translation",
    serviceType: "Academic Credential Translation",
    breadcrumbLabel: "WES Academic Translation",
    faqs: WES_FAQS,
    price: PRICING.pricePerPage.toFixed(2),
    unitText: "per 250-word page",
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
                <span className="text-slate-900 font-semibold">WES Academic Translation</span>
              </nav>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-xs font-bold uppercase tracking-wide">
                    <GraduationCap className="w-4 h-4 text-[#173d40]" />
                    WES, ECE &amp; NACES Format-Matched • ATA Member #{SITE.ataMemberNumber}
                  </span>

                  <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                    WES Certified Translation for Academic Transcripts &amp; Diplomas
                  </h1>

                  <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                    Precision word-for-word <strong className="text-slate-900">academic transcript translation</strong> and{" "}
                    <strong className="text-slate-900">diploma translation</strong> engineered to pass WES, ECE, Josef Silny, university admissions, and medical/engineering boards on the first review — starting at{" "}
                    <strong className="text-[#173d40]">${PRICING.pricePerPage.toFixed(2)}/page</strong>.
                  </p>

                  <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-4 text-sm text-slate-800 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong>Strict Grading Scale &amp; Course Fidelity:</strong>{" "}
                      Every course code, credit weight, grading key, and registrar seal is replicated in clean tabular format without unauthorized GPA modifications.
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <LandingOrderCta
                      label={`Order WES Translation ($${PRICING.pricePerPage.toFixed(2)}/pg)`}
                      draft={{ serviceType: "certified", pageCount: 1, targetLang: "English" }}
                    />
                    <Link
                      href="/uscis-certified-translation"
                      className="bg-white border-2 border-[#173d40] text-[#173d40] hover:bg-[#173d40] hover:text-white font-extrabold py-3.5 px-7 rounded-xl inline-flex items-center justify-center gap-2 transition-all text-sm"
                    >
                      USCIS Visa Translations
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white border-2 border-[#173d40] rounded-2xl p-6 sm:p-8 shadow-xl space-y-5">
                  <div className="border-b border-slate-100 pb-4">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#173d40]">
                      Certified Academic Rate
                    </span>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-4xl font-extrabold text-[#173d40]">
                        ${PRICING.pricePerPage.toFixed(2)}
                      </span>
                      <span className="text-sm text-slate-500 font-semibold">/ page (up to 250 words)</span>
                    </div>
                  </div>

                  <ul className="space-y-3 text-sm text-slate-700">
                    {[
                      "Accepted by WES, ECE & all NACES credential evaluators",
                      "Line-by-line tabular alignment of grades & credit hours",
                      "Literal preservation of foreign grading scales & honors",
                      "Signed Statement of Accuracy on agency letterhead",
                      "Digital PDF delivered within 24 hours (12h Rush available)",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" strokeWidth={2.75} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <LandingOrderCta
                    label="Upload Transcripts & Order"
                    draft={{ serviceType: "certified", pageCount: 1, targetLang: "English" }}
                    className="w-full"
                  />

                  <p className="text-xs text-center text-slate-500 flex items-center justify-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#173d40]" />
                    24-Hour Turnaround • 100% Acceptance Guarantee
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-4">
              <div className="text-center max-w-3xl mx-auto mb-10">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Engineered for Major Credential Evaluators &amp; Licensing Boards
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {EVALUATORS.map((ev) => (
                  <div key={ev.name} className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-2.5">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">{ev.name}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{ev.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200">
            <div className="max-w-4xl mx-auto px-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 text-center mb-8">
                Academic &amp; WES Translation FAQs
              </h2>
              <LandingFaqList faqs={WES_FAQS} />
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </OrderExperienceProvider>
  );
}
