import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `Verified Client Reviews & Case Studies | ${SITE.name}`,
  description:
    "Browse 100+ client reviews and representative case studies for USCIS certified translations, WES academic transcripts, and legal documents across 65+ languages.",
  alternates: {
    canonical: "/reviews",
  },
  openGraph: {
    title: `Client Reviews & Case Studies | ${SITE.name}`,
    description:
      "Read client feedback and USCIS / WES / court case studies across Spanish, Persian (Farsi), Dari, Pashto, Urdu, Arabic, Ukrainian & 65+ languages.",
    url: "/reviews",
  },
};

export default function ReviewsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
