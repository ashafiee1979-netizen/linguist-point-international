"use client";

import React from "react";
import Link from "next/link";
import { Landmark, Scale, GraduationCap, ArrowRight } from "lucide-react";
import { IconTile } from "@/components/ui/IconTile";
import {
  SectionHeading,
  SECTION_PADDING,
  SECTION_FOOTNOTE_GAP,
} from "@/components/ui/SectionHeading";
import { useOrderModalOptional } from "@/components/OrderExperienceContext";

interface IndustriesSectionProps {
  onOpenOrder?: () => void;
}

const INDUSTRIES = [
  {
    icon: Landmark,
    title: "Immigration, USCIS & Law Firms",
    body: "8 CFR § 103.2(b)(3) certified translations format-matched for USCIS I-485, N-400, I-130, NVC consular filings, asylum packets, and urgent RFE response translation.",
    documents: ["Birth Certificate", "Marriage License", "RFE Packets", "Police Clearance"],
    href: "/uscis-certified-translation",
    linkLabel: "USCIS Certified Translation Guide",
  },
  {
    icon: Scale,
    title: "Immigration Law Firms & Legal Courts",
    body: "Court-admissible translations, litigation exhibits, and VRI & OPI interpretation access via our institutional partner network for immigration attorneys and legal counsel.",
    documents: ["Court Pleadings", "Commercial Contracts", "Net-30 Partner Tiers", "Power of Attorney"],
    href: "/immigration-law-firms",
    linkLabel: "Immigration Law Firm Partnerships",
  },
  {
    icon: GraduationCap,
    title: "Academic, WES & ECE Evaluations",
    body: "Rigorous format-matched transcript and diploma translations approved by WES, ECE, all NACES evaluators, U.S. universities, and state licensing boards.",
    documents: ["Transcripts", "Diplomas & Degrees", "Course Syllabus", "Medical Licenses"],
    href: "/wes-academic-translation",
    linkLabel: "WES Academic Translation Guide",
  },
];

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({ onOpenOrder }) => {
  const orderCtx = useOrderModalOptional();
  const handleStartOrder = () => {
    if (onOpenOrder) {
      onOpenOrder();
    } else {
      orderCtx?.openOrder();
    }
  };

  return (
    <section className={`${SECTION_PADDING} bg-slate-50 border-b border-slate-200`} id="industries">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading
          eyebrow="Accredited Subject-Matter Linguists"
          title="Specialized Solutions for Regulated Sectors"
          description="Our translators possess deep sector expertise in legal codes, clinical records, academic credentials, and USCIS immigration filings."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {INDUSTRIES.map((industry) => {
            const Icon = industry.icon;
            return (
              <div
                key={industry.title}
                className="bg-white border border-slate-200 rounded-2xl p-7 shadow-sm hover:border-teal-400 hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col"
              >
                <IconTile icon={Icon} size="xl" tone="brand" className="mb-5" />
                <h3 className="text-base sm:text-lg font-bold text-slate-900">{industry.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mt-2.5 flex-grow">{industry.body}</p>
                <ul className="flex flex-wrap gap-2 mt-5 pt-5 border-t border-slate-100">
                  {industry.documents.map((doc) => (
                    <li
                      key={doc}
                      className="text-xs font-semibold text-[#173d40] bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-md"
                    >
                      {doc}
                    </li>
                  ))}
                </ul>
                <Link
                  href={industry.href}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#173d40] hover:text-[#f59e0b] transition-colors"
                >
                  <span>{industry.linkLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>

        <div className={`${SECTION_FOOTNOTE_GAP} text-center`}>
          <p className="text-sm sm:text-base text-slate-600">
            Need specialized sector translation for immigration, courts, or university admissions?{" "}
            <button
              onClick={handleStartOrder}
              className="font-extrabold text-[#173d40] underline underline-offset-4 hover:text-[#f59e0b] transition-colors"
            >
              Start Order
            </button>
          </p>
        </div>
      </div>
    </section>
  );
};
