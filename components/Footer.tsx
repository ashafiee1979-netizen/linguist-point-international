import React from "react";
import Link from "next/link";
import { Phone, Mail, Clock } from "lucide-react";
import { SITE } from "@/lib/site";
import { PRICING } from "@/lib/pricing";

interface FooterColumn {
  heading: string;
  links: { label: string; href: string }[];
}

const COLUMNS: FooterColumn[] = [
  {
    heading: "Services",
    links: [
      { label: "USCIS Certified Translation", href: "/uscis-certified-translation" },
      { label: "WES Academic Translation", href: "/wes-academic-translation" },
      { label: "For Immigration Law Firms", href: "/immigration-law-firms" },
      { label: `Certified Rate ($${PRICING.pricePerPage.toFixed(2)}/pg)`, href: "/#services" },
      { label: `Standard Rate ($${PRICING.pricePerWord.toFixed(2)}/wd)`, href: "/#services" },
      { label: "Client Reviews (100+)", href: "/reviews" },
      { label: "Enterprise & RFPs", href: "/#enterprise-proposal" },
    ],
  },
  {
    heading: "Specialized Solutions",
    links: [
      { label: "USCIS I-485 / N-400 / RFE", href: "/uscis-certified-translation" },
      { label: "WES / ECE Transcripts", href: "/wes-academic-translation" },
      { label: "Law Firm Net-30 Partners", href: "/immigration-law-firms" },
      { label: "ATA & Statutory Acceptance", href: "/#institutions" },
      { label: "PUL Enterprise & VRI/OPI", href: "/#heritage" },
      { label: "Industry Solutions", href: "/#industries" },
    ],
  },
  {
    heading: "Popular Languages",
    links: [
      { label: "Persian (Farsi) to English", href: "/languages/persian-farsi" },
      { label: "Dari to English", href: "/languages/dari" },
      { label: "Pashto to English", href: "/languages/pashto" },
      { label: "Urdu to English", href: "/languages/urdu" },
      { label: "Arabic to English", href: "/languages/arabic" },
      { label: "Ukrainian to English", href: "/languages/ukrainian" },
      { label: "Spanish to English", href: "/languages/spanish" },
    ],
  },
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 text-sm pt-12 sm:pt-16 pb-10 sm:pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-10 sm:mb-12">
          {/* Brand Info */}
          <div className="space-y-3.5 sm:col-span-2 lg:col-span-2">
            <span className="text-white font-extrabold text-base sm:text-lg tracking-tight block">
              LINGUIST POINT INTERNATIONAL
            </span>
            <p className="text-slate-400 leading-relaxed text-sm max-w-sm">
              {SITE.name} is a premier translation agency delivering 8 CFR § 103.2(b)(3) certified, legal, academic, and enterprise translations across {SITE.languageCount} languages, plus VRI &amp; OPI interpretation via our parent partners.
            </p>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 pt-1">
              <span className="font-bold text-slate-300">ATA Member #{SITE.ataMemberNumber}</span>
              <span aria-hidden="true">•</span>
              <span className="font-bold text-slate-300">USCIS Approved</span>
            </div>
          </div>

          {COLUMNS.map((column) => (
            <div key={column.heading}>
              <h2 className="text-white font-bold text-sm uppercase tracking-wider mb-3.5">
                {column.heading}
              </h2>
              <ul className="space-y-1.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="inline-block py-0.5 text-slate-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-6 border-t border-slate-800 text-sm">
          <a
            href={SITE.phoneHref}
            className="flex items-center gap-2 text-white hover:text-[#f59e0b] transition-colors font-medium"
          >
            <Phone className="w-4 h-4 text-[#f59e0b] flex-shrink-0" />
            {SITE.phone}
          </a>
          <a
            href={SITE.emailHref}
            className="flex items-center gap-2 text-white hover:text-[#f59e0b] transition-colors break-all font-medium"
          >
            <Mail className="w-4 h-4 text-[#f59e0b] flex-shrink-0" />
            {SITE.email}
          </a>
          <span className="flex items-center gap-2 text-slate-300 font-medium">
            <Clock className="w-4 h-4 text-[#f59e0b] flex-shrink-0" />
            24/7 Global Client Desk
          </span>
        </div>

        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="text-center sm:text-left text-slate-400">
            &copy; {new Date().getFullYear()} {SITE.name}. All Rights Reserved. Backed by PUL Global Partners.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-slate-500">
            <span>Terms of Service</span>
            <span aria-hidden="true">•</span>
            <span>Privacy Policy (HIPAA / GDPR)</span>
            <span aria-hidden="true">•</span>
            <Link href="/uscis-certified-translation" className="hover:text-slate-300 transition-colors">
              USCIS Guarantee
            </Link>
            <span aria-hidden="true">•</span>
            <span>Security Protocols</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
