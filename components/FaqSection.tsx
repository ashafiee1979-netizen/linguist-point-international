"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { PRICING } from "@/lib/pricing";
import { HOME_FAQS } from "@/lib/faqs";
import {
  SectionHeading,
  SECTION_PADDING,
  SECTION_FOOTNOTE_GAP,
} from "@/components/ui/SectionHeading";
import { useOrderModalOptional } from "@/components/OrderExperienceContext";

interface FaqItem {
  q: string;
  a: React.ReactNode;
}

const RICH_ANSWERS: Record<number, React.ReactNode> = {
  1: (
    <>
      <p>
        We unconditionally guarantee that your certified translation will be accepted by U.S. Citizenship and Immigration Services (USCIS) under federal regulation{" "}
        <strong className="text-slate-800">8 CFR § 103.2(b)(3)</strong> (as well as 8 CFR § 204.2(a)(1)(iii) for family-based petitions). In the rare event that USCIS requests clarification (RFE) regarding the translation, our legal compliance team delivers urgent RFE response translation and re-certified documentation at zero charge within 12 hours. If USCIS issues a rejection solely and directly attributable to our translation, we will issue an immediate 100% full refund.
      </p>
      <p className="mt-3 pt-3 border-t border-slate-100">
        <strong className="text-slate-800">Legal Disclaimer:</strong> Clients must submit clear, legible source documents. Our guarantee applies strictly to our translation accuracy; we do not verify or warrant the legal validity or authenticity of the underlying foreign original document issued by third-party authorities.
      </p>
    </>
  ),
  2: (
    <>
      Under federal regulation <strong className="text-slate-800">8 CFR § 103.2(b)(3)</strong> (and 8 CFR § 204.2), USCIS does{" "}
      <strong className="text-slate-800">not</strong> require translations to be notarized; a signed and stamped Certificate of Translation Accuracy from an established translation agency is completely sufficient. However, notarization is legally mandated by specific foreign consulates, apostille authorities, judicial courts, and certain state DMVs. We provide optional notary public acknowledgment seals on all language pairs for {`$${PRICING.notarizationFee.toFixed(2)}`}, which can be selected with one click during ordering.
    </>
  ),
  6: (
    <>
      To maintain legal truthfulness and regulatory compliance under penalty of perjury, translators are prohibited by federal standards from guessing or fabricating illegible words. Any portion of a document that is obscured, physically torn, blurred, or illegible due to poor scan quality is formally noted in brackets as{" "}
      <code className="font-mono text-[11px] bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded text-slate-800">
        [illegible]
      </code>{" "}
      or{" "}
      <code className="font-mono text-[11px] bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded text-slate-800">
        [seal illegible]
      </code>
      . If your original document contains faint handwriting or damaged sections, we strongly advise providing a higher-resolution scan or clarifying notes when placing your order.
    </>
  ),
  7: (
    <>
      <strong className="text-slate-800">
        Certified Translations ({`$${PRICING.pricePerPage.toFixed(2)}`}/page)
      </strong>{" "}
      are non-editable, tamper-evident PDF documents issued with our signed &amp; stamped Certificate of Accuracy, specifically tailored for official, governmental, legal, and academic bodies.{" "}
      <strong className="text-slate-800">
        Standard Translations ({`$${PRICING.pricePerWord.toFixed(2)}`}/word)
      </strong>{" "}
      are delivered in editable formats (DOCX, XLSX, PPTX) preserving visual layout, designed for business contracts, employee handbooks, websites, marketing materials, and personal correspondence where formal certification is not required.
    </>
  ),
  9: (
    <>
      No, you do <strong className="text-slate-800">not</strong> need to mail your original documents. You can simply upload a clear digital scan or high-resolution smartphone photo (PDF, JPG, PNG). USCIS, WES, and virtually all modern regulatory agencies officially accept electronic copies of certified translations. If you need physical hard copies bearing original wet-ink signatures and embossed notary stamps (for apostille or court presentations), we offer 2-Day Priority Mail and Overnight FedEx shipping.
    </>
  ),
};

const FAQ_ITEMS: FaqItem[] = HOME_FAQS.map((entry, idx) => ({
  q: entry.q,
  a: RICH_ANSWERS[idx] ?? entry.answerText,
}));

interface FaqSectionProps {
  onOpenOrder?: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onOpenOrder }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const orderCtx = useOrderModalOptional();

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  const handleStartOrder = () => {
    if (onOpenOrder) {
      onOpenOrder();
    } else {
      orderCtx?.openOrder();
    }
  };

  return (
    <section className={`${SECTION_PADDING} bg-slate-50 border-b border-slate-200`} id="faq">
      <div className="max-w-7xl mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <SectionHeading
            eyebrow="Clarity & Legal Compliance"
            title="Frequently Asked Questions"
            description="Comprehensive details on our certified translation standards, 8 CFR § 103.2(b)(3) statutory acceptance guarantees, confidentiality, and page counting policies."
          />

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className={`bg-white border rounded-xl overflow-hidden shadow-xs transition-colors ${
                    isOpen ? "border-teal-300" : "border-slate-200"
                  }`}
                >
                  <h3>
                    <button
                      onClick={() => toggle(idx)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
                      id={`faq-trigger-${idx}`}
                      className="w-full text-left px-5 sm:px-6 py-4 flex items-center justify-between gap-4 font-bold text-slate-900 hover:text-[#173d40] transition-colors"
                    >
                      <span className="text-sm sm:text-base">{item.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#173d40]" : ""
                        }`}
                      />
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${idx}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${idx}`}
                    hidden={!isOpen}
                    className="px-5 sm:px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100 animate-fade-in"
                  >
                    {item.a}
                  </div>
                </div>
              );
            })}
          </div>

          <div className={`${SECTION_FOOTNOTE_GAP} text-center`}>
            <p className="text-sm sm:text-base text-slate-600">
              Have documents ready for official certification? Standard delivery in 24 hours.{" "}
              <button
                onClick={handleStartOrder}
                className="font-extrabold text-[#173d40] underline underline-offset-4 hover:text-[#f59e0b] transition-colors"
              >
                Start Order
              </button>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
