import { PRICING } from "./pricing";
import type { FaqEntry } from "./faqs";

export interface LanguageLandingConfig {
  slug: string;
  /** Exact language name matching POPULAR_LANGUAGES / OrderModal <select> option. */
  sourceLang: string;
  shortName: string;
  flagCode: string;
  title: string;
  metaDescription: string;
  badge: string;
  h1: string;
  heroSubtitle: string;
  commonDocuments: {
    name: string;
    detail: string;
  }[];
  complianceHighlight: string;
  faqs: FaqEntry[];
}

export const LANGUAGE_LANDINGS: LanguageLandingConfig[] = [
  {
    slug: "persian-farsi",
    sourceLang: "Persian (Farsi)",
    shortName: "Persian (Farsi)",
    flagCode: "ir",
    title: `Certified Persian (Farsi) to English Translation | $${PRICING.pricePerPage.toFixed(2)}/Page | USCIS Accepted`,
    metaDescription: `8 CFR § 103.2(b)(3) USCIS certified Persian (Farsi) to English translation at $${PRICING.pricePerPage.toFixed(2)}/page with 24-hour delivery. Shenasnameh, birth & marriage certificates, academic diplomas & SIV/asylum packets.`,
    badge: "USCIS & SIV/Asylum Specialist • 8 CFR § 103.2(b)(3)",
    h1: "Certified Persian (Farsi) to English Translation",
    heroSubtitle: `Official ATA-compliant certified translations of Iranian civil records (Shenasnameh), birth & marriage certificates, diplomas, and asylum/USCIS immigration packets — $${PRICING.pricePerPage.toFixed(2)}/page with 24-hour digital PDF delivery.`,
    commonDocuments: [
      {
        name: "Shenasnameh (National Identity Booklet)",
        detail: "Complete page-by-page translation of all entries, margins, stamps, and civil status annotations with exact Solar Hijri to Gregorian date conversions.",
      },
      {
        name: "Marriage Contract (Aghdnameh) & Divorce Decrees",
        detail: "Verbatim certified translations of official notary marriage deeds, court judgments, and registry amendments for I-130 and I-485 petitions.",
      },
      {
        name: "Birth Certificates & Kart-e Melli",
        detail: "Clear formatting replicating seals, registration numbers, and provincial registry stamps accepted by USCIS, NVC, and U.S. passport agencies.",
      },
      {
        name: "University Diplomas & Academic Transcripts (WES/ECE)",
        detail: "Exact course-by-course translations for Sharif, University of Tehran, Azad, and Iranian medical universities formatted for NACES evaluators.",
      },
      {
        name: "Military Exemption Cards & Legal Affidavits",
        detail: "Certified translation of Payan-e Khedmat, Moafiat cards, Vekalatnameh (Powers of Attorney), and court records for immigration & asylum filings.",
      },
      {
        name: "SIV, Asylum & RFE Response Packets",
        detail: "Priority 12-hour express rush available for urgent USCIS Request for Evidence (RFE) deadlines, affirmative asylum, and EOIR immigration court packets.",
      },
    ],
    complianceHighlight:
      "Every Persian (Farsi) translation includes a signed Certificate of Translation Accuracy satisfying 8 CFR § 103.2(b)(3) and 8 CFR § 204.2(a)(1)(iii), preserving exact name transliterations matching your passport and I-94.",
    faqs: [
      {
        q: "How do you translate a multi-page Iranian Shenasnameh for USCIS?",
        answerText:
          "Our native Farsi legal translators translate every filled page, marginal annotation, civil registry stamp, and spouse/child section of your Shenasnameh, converting Solar Hijri (Shamsi) calendar dates cleanly into Gregorian dates alongside the original Persian dates so USCIS officers can audit every record easily.",
      },
      {
        q: "Are your Persian to English translations accepted by USCIS and immigration courts?",
        answerText:
          "Yes, 100% guaranteed. Every translation includes a signed Certificate of Accuracy meeting federal regulation 8 CFR § 103.2(b)(3) and EOIR immigration court rules. Digital PDF copies are accepted directly by USCIS with no physical mailing required.",
      },
      {
        q: "Can you match my exact passport spelling for Persian names?",
        answerText:
          "Yes. Because Farsi-to-English transliterations can vary (e.g., Hossein vs. Hussein or Mohammad vs. Muhammad), we follow your passport, visa, or prior USCIS filing spelling consistently across every document in your packet.",
      },
      {
        q: "How much does a Persian birth or marriage certificate translation cost?",
        answerText: `Certified Persian (Farsi) translations cost $${PRICING.pricePerPage.toFixed(2)} per page (up to 250 words), delivered within 24 hours as a signed digital PDF. Optional 12-hour rush delivery (+$${PRICING.rushFee.toFixed(2)}) and notarization (+$${PRICING.notarizationFee.toFixed(2)}) are available.`,
      },
    ],
  },
  {
    slug: "dari",
    sourceLang: "Dari",
    shortName: "Dari",
    flagCode: "af",
    title: `Certified Dari to English Translation | $${PRICING.pricePerPage.toFixed(2)}/Page | USCIS & SIV Accepted`,
    metaDescription: `8 CFR § 103.2(b)(3) USCIS certified Dari to English translation at $${PRICING.pricePerPage.toFixed(2)}/page in 24 hours. Afghan Tazkira (paper & e-Tazkira), Nikah Khat marriage records, diplomas, and SIV/asylum filings.`,
    badge: "SIV, Humanitarian Parole & USCIS Dari Specialist",
    h1: "Certified Dari to English Translation",
    heroSubtitle: `Specialized, 8 CFR § 103.2(b)(3) USCIS-certified Dari translations for Afghan Tazkira, Nikah Khat marriage records, academic transcripts, and SIV / humanitarian / green card filings at $${PRICING.pricePerPage.toFixed(2)}/page.`,
    commonDocuments: [
      {
        name: "Afghan Tazkira (Paper & Electronic e-Tazkira)",
        detail: "Accurate transcription of registration numbers, volume/page references, provincial stamps, and Solar Hijri dates converted cleanly to Gregorian format.",
      },
      {
        name: "Nikah Khat (Marriage Certificate) & Court Records",
        detail: "Certified translations of Ministry of Justice marriage deeds, family court verification letters, and civil birth certificates for USCIS I-130 and I-485.",
      },
      {
        name: "SIV Employment & Badge Verification Letters",
        detail: "Urgent certified translations supporting Special Immigrant Visa (SIV), Chief of Mission approvals, humanitarian parole, and asylum packets.",
      },
      {
        name: "Kabul & Provincial University Transcripts (WES/ECE)",
        detail: "Line-by-line academic credential translations for Baccalaureate certificates, university diplomas, and medical/engineering mark sheets.",
      },
    ],
    complianceHighlight:
      "Backed by institutional Dari & Afghan legal translation teams under PUL Consulting Services, ensuring exact dialect accuracy, Sharia/civil registry phrasing, and 100% USCIS acceptance.",
    faqs: [
      {
        q: "Do you translate both traditional paper Tazkiras and electronic e-Tazkiras from Dari?",
        answerText:
          "Yes. Our accredited Dari translators are experienced with both traditional handwritten provincial paper Tazkiras and modern NSIA electronic e-Tazkiras, including all verification stamps, barcodes, and civil registration numbers.",
      },
      {
        q: "Are Dari translations accepted for USCIS, SIV, and Refugee/Asylum petitions?",
        answerText:
          "Yes. Every translation carries our signed and stamped Certificate of Translation Accuracy compliant with 8 CFR § 103.2(b)(3) and Department of State / NVC standards, and is backed by our 100% acceptance guarantee.",
      },
      {
        q: "How fast can you deliver urgent Dari RFE response translations?",
        answerText: `Standard delivery is within 24 hours, and our 12-Hour Express Rush option (+$${PRICING.rushFee.toFixed(2)}) prioritizes urgent USCIS Request for Evidence (RFE) and asylum deadlines.`,
      },
    ],
  },
  {
    slug: "pashto",
    sourceLang: "Pashto",
    shortName: "Pashto",
    flagCode: "af",
    title: `Certified Pashto to English Translation | $${PRICING.pricePerPage.toFixed(2)}/Page | USCIS Accepted`,
    metaDescription: `USCIS 8 CFR § 103.2(b)(3) certified Pashto to English translation at $${PRICING.pricePerPage.toFixed(2)}/page with 24-hour delivery. Tazkira, civil records, marriage contracts, diplomas, and SIV/asylum immigration packets.`,
    badge: "USCIS, SIV & Asylum Pashto Certified Team",
    h1: "Certified Pashto to English Translation",
    heroSubtitle: `Accredited native Pashto translators delivering USCIS-compliant certified translations of Tazkira, marriage deeds, legal affidavits, and SIV/immigration packets at $${PRICING.pricePerPage.toFixed(2)}/page within 24 hours.`,
    commonDocuments: [
      {
        name: "Pashto Tazkira & Birth Registration Records",
        detail: "Verbatim certified translations preserving handwritten entries, provincial stamps, registration tables, and Solar Hijri date conversions.",
      },
      {
        name: "Marriage Certificates (Nikah) & Family Petitions",
        detail: "Certified Pashto-to-English translations accepted for USCIS I-130, I-485, N-400, and National Visa Center (NVC) submissions.",
      },
      {
        name: "Asylum Evidence, Threat Letters & Witness Statements",
        detail: "Confidential, NDA-protected human translations of supporting evidence, tribal/community affidavits, and legal exhibits for EOIR immigration court.",
      },
      {
        name: "Academic Diplomas & School Transcripts",
        detail: "Clean format-matched translations accepted by WES, ECE, state licensing boards, and U.S. universities.",
      },
    ],
    complianceHighlight:
      "Every Pashto document is translated by vetted native Pashto linguists—never machine translation—and double-checked for consistent name transliteration and 8 CFR § 103.2(b)(3) compliance.",
    faqs: [
      {
        q: "Can you translate handwritten Pashto letters or stamps for immigration court?",
        answerText:
          "Yes. Our native Pashto specialists handle handwritten civil records, personal declarations, and stamped municipal documents, faithfully transcribing every visible mark and following federal [illegible] notation rules if any section is damaged.",
      },
      {
        q: "How quickly will I receive my certified Pashto translation?",
        answerText: `Certified Pashto translations are delivered within 24 hours as a signed digital PDF accepted by USCIS. Urgent 12-hour express rush delivery is available for +$${PRICING.rushFee.toFixed(2)}.`,
      },
      {
        q: "Does USCIS require notarization on Pashto translations?",
        answerText:
          "No. Under 8 CFR § 103.2(b)(3), USCIS requires a signed Certificate of Translation Accuracy, not notarization. However, we offer optional notarization if needed for state courts or consular legalization.",
      },
    ],
  },
  {
    slug: "urdu",
    sourceLang: "Urdu",
    shortName: "Urdu",
    flagCode: "pk",
    title: `Certified Urdu to English Translation | $${PRICING.pricePerPage.toFixed(2)}/Page | Nikahnama & NADRA`,
    metaDescription: `8 CFR § 103.2(b)(3) USCIS certified Urdu to English translation at $${PRICING.pricePerPage.toFixed(2)}/page in 24 hours. Nikahnama marriage contracts, NADRA birth/marriage certificates, police clearance, and HEC academic transcripts.`,
    badge: "Nikahnama, NADRA & HEC Urdu Specialist",
    h1: "Certified Urdu to English Translation",
    heroSubtitle: `Official USCIS-certified Urdu translations for handwritten or printed Nikahnama contracts, NADRA birth & marriage certificates, court decrees, and academic transcripts — $${PRICING.pricePerPage.toFixed(2)}/page in 24 hours.`,
    commonDocuments: [
      {
        name: "Nikahnama (Urdu Marriage Contract)",
        detail: "Line-by-line certified translation of all 25 clauses, dower (Haq Mehr) stipulations, Union Council seals, bride/groom details, and witness signatures.",
      },
      {
        name: "NADRA Birth, Marriage & Family Registration (FRC)",
        detail: "Precision formatting of NADRA bilingual/Urdu civil certificates, Form B (CRC), and divorce decrees for USCIS I-130, I-485, and N-400 filings.",
      },
      {
        name: "Academic Degrees, HEC Transcripts & Board Mark Sheets",
        detail: "Format-matched certified translations for BISE matric/intermediate certificates and university degrees submitted to WES, ECE, and NACES evaluators.",
      },
      {
        name: "Succession Certificates, Affidavits & Property Records",
        detail: "High Court orders, Fard Malkiat land records, and police character certificates delivered with ATA-compliant accuracy statements.",
      },
    ],
    complianceHighlight:
      "Experienced with Nastaliq Urdu handwriting in older Nikahnama contracts and Union Council stamps, guaranteeing zero RFEs under 8 CFR § 103.2(b)(3) and NVC guidelines.",
    faqs: [
      {
        q: "Can you read and translate handwritten Urdu Nikahnama forms accurately?",
        answerText:
          "Yes. Our Urdu legal translators are specifically trained in reading handwritten Nastaliq Urdu entries on Pakistani Nikahnama forms, translating every numbered clause, Union Council stamp, and witness signature into a clean tabular English format.",
      },
      {
        q: "Is a certified Urdu translation accepted by USCIS without sending physical mail?",
        answerText:
          "Yes. USCIS officially accepts high-resolution digital PDF copies of certified translations bearing our signed Certificate of Accuracy under 8 CFR § 103.2(b)(3). You can upload clear smartphone photos or PDFs in under 60 seconds.",
      },
      {
        q: "What is the price for a 2-page Nikahnama translation?",
        answerText: `At $${PRICING.pricePerPage.toFixed(2)} per 250-word page, a standard 2-page Nikahnama costs $${(PRICING.pricePerPage * 2).toFixed(2)} total with 24-hour digital delivery included.`,
      },
    ],
  },
  {
    slug: "arabic",
    sourceLang: "Arabic",
    shortName: "Arabic",
    flagCode: "sa",
    title: `Certified Arabic to English Translation | $${PRICING.pricePerPage.toFixed(2)}/Page | USCIS Accepted`,
    metaDescription: `8 CFR § 103.2(b)(3) USCIS certified Arabic to English translation at $${PRICING.pricePerPage.toFixed(2)}/page with 24-hour turnaround. Birth & marriage certificates, family books, university transcripts, and consular records.`,
    badge: "USCIS, Consular & Academic Arabic Specialist",
    h1: "Certified Arabic to English Translation",
    heroSubtitle: `Official human-certified Arabic translations for civil birth/marriage certificates, family registry books, university diplomas, and commercial legal filings across all MENA dialects — $${PRICING.pricePerPage.toFixed(2)}/page in 24 hours.`,
    commonDocuments: [
      {
        name: "Birth, Marriage & Family Civil Registry Books",
        detail: "Certified translations of civil status extracts, marriage contracts (Aqd Zawaj), and family booklets from Egypt, Jordan, Lebanon, Iraq, Syria, Morocco, Saudi Arabia & UAE.",
      },
      {
        name: "Academic Transcripts & University Degrees",
        detail: "Format-preserved translations of Thanaweya Amma, bachelor's/master's diplomas, and clinical course syllabi for WES, ECE, and ECFMG evaluations.",
      },
      {
        name: "Police Clearance, Military & Immigration Records",
        detail: "Certified translations formatted for USCIS I-485, I-130, N-400, NVC consular processing, and U.S. asylum filings.",
      },
      {
        name: "Commercial Registries & Powers of Attorney",
        detail: "Chamber of Commerce certificates, bank statements, and legal powers of attorney with optional notary acknowledgment seal.",
      },
    ],
    complianceHighlight:
      "Handled exclusively by native Arabic-English legal & academic linguists proficient in Hijri/Gregorian date notation and exact regional civil stamps under 8 CFR § 103.2(b)(3).",
    faqs: [
      {
        q: "Do you handle Hijri calendar dates on Arabic birth and marriage certificates?",
        answerText:
          "Yes. Our Arabic translators retain the original Hijri dates alongside accurate Gregorian conversions and clearly translate all Ministry of Interior, Sharia court, or civil registry stamps.",
      },
      {
        q: "Are your Arabic translations accepted by WES and U.S. medical/engineering boards?",
        answerText:
          "Yes. Our certified translations meet the exact format-matching standards required by WES, ECE, ECFMG, state DMVs, and U.S. federal and state courts.",
      },
      {
        q: "Can I order certified Arabic to English translation with 12-hour rush?",
        answerText: `Yes! Select 12-Hour Priority Express Rush (+$${PRICING.rushFee.toFixed(2)}) during checkout to receive your certified PDF in 12 hours or less.`,
      },
    ],
  },
  {
    slug: "ukrainian",
    sourceLang: "Ukrainian",
    shortName: "Ukrainian",
    flagCode: "ua",
    title: `Certified Ukrainian to English Translation | $${PRICING.pricePerPage.toFixed(2)}/Page | USCIS & WES`,
    metaDescription: `8 CFR § 103.2(b)(3) USCIS certified Ukrainian to English translation at $${PRICING.pricePerPage.toFixed(2)}/page with 24-hour delivery. Birth & marriage certificates, internal passports, U4U/TPS/I-485 packets, and WES diplomas.`,
    badge: "USCIS, U4U/TPS & WES Ukrainian Specialist",
    h1: "Certified Ukrainian to English Translation",
    heroSubtitle: `Fast, accredited Ukrainian to English certified translations of civil registry certificates (Svidotstvo), diplomas, court decrees, and USCIS / TPS / U4U immigration packets — $${PRICING.pricePerPage.toFixed(2)}/page in 24 hours.`,
    commonDocuments: [
      {
        name: "Civil Birth, Marriage & Divorce Certificates",
        detail: "Verbatim certified translations of Ukrainian Ministry of Justice registry certificates (Svidotstvo pro narodzhennya / shlyub) for I-485, TPS, and naturalization.",
      },
      {
        name: "Ukrainian University Diplomas & Dodatok Supplements",
        detail: "Exact tabular translations of diplomas, academic grade appendices (Dodatok do dyploma), and hours/ECTS credits for WES and ECE evaluations.",
      },
      {
        name: "Passports, Military Books & Police Clearances",
        detail: "Certified translations of internal passport pages, residence registration stamps, and Ministry of Internal Affairs background checks.",
      },
      {
        name: "Powers of Attorney & Notarial Court Orders",
        detail: "Precision legal translations with optional notarization for U.S. family courts, custody orders, and banking compliance.",
      },
    ],
    complianceHighlight:
      "Consistent Ukrainian-to-English transliteration aligned with your foreign biometric passport (zakordonnyi pasport) and compliant with 8 CFR § 103.2(b)(3).",
    faqs: [
      {
        q: "Do you translate both Soviet-era green booklets and modern Ukrainian certificates?",
        answerText:
          "Yes. Our Ukrainian translators handle both historical Soviet-era bilingual/Ukrainian civil booklets and modern Ukrainian Ministry of Justice extracts, capturing every stamp, seal, and handwritten registry entry.",
      },
      {
        q: "Are your Ukrainian diploma translations accepted by WES and U.S. universities?",
        answerText:
          "Yes. We carefully preserve multi-column course tables, credit hours, and grading scales on both the main Diploma and the Dodatok appendix in a clean layout approved by WES, ECE, and U.S. admissions offices.",
      },
      {
        q: "How fast can I receive my certified Ukrainian translation?",
        answerText: `Standard certified turnaround is within 24 hours as a signed digital PDF ($${PRICING.pricePerPage.toFixed(2)}/page), with 12-hour express rush available.`,
      },
    ],
  },
  {
    slug: "spanish",
    sourceLang: "Spanish",
    shortName: "Spanish",
    flagCode: "es",
    title: `Certified Spanish to English Translation | $${PRICING.pricePerPage.toFixed(2)}/Page | USCIS Accepted`,
    metaDescription: `8 CFR § 103.2(b)(3) USCIS certified Spanish to English translation at $${PRICING.pricePerPage.toFixed(2)}/page in 24 hours. Acta de Nacimiento, Acta de Matrimonio, diplomas, and court records with 100% guarantee.`,
    badge: "USCIS, NVC & Legal Spanish Specialist",
    h1: "Certified Spanish to English Translation",
    heroSubtitle: `Fast, 8 CFR § 103.2(b)(3) USCIS-certified Spanish to English translations of Acta de Nacimiento, Acta de Matrimonio, court filings, driver's licenses, and university transcripts — $${PRICING.pricePerPage.toFixed(2)}/page in 24 hours.`,
    commonDocuments: [
      {
        name: "Acta de Nacimiento & Acta de Matrimonio",
        detail: "Complete translations of Mexican, Colombian, Venezuelan, Central American, and Spanish civil registry birth, marriage, and divorce certificates including marginal notes.",
      },
      {
        name: "Constancia / Carta de No Antecedentes Penales",
        detail: "Certified federal & state police clearance translations ready for NVC consular interviews, I-485 adjustment of status, and N-400 naturalization.",
      },
      {
        name: "Títulos Universitarios & Certificados de Estudios",
        detail: "Exact academic transcripts, school records, and professional cedulas formatted for WES, ECE, and U.S. state licensing boards.",
      },
      {
        name: "Driver's Licenses, Medical Records & Court Decrees",
        detail: "Accepted by State DMVs nationwide, federal/state family courts, and hospital networks with optional notary seal.",
      },
    ],
    complianceHighlight:
      "Backed by 100% USCIS acceptance guarantee under 8 CFR § 103.2(b)(3) — every civil seal, CURP/folio number, and back-page apostille endorsement is translated verbatim.",
    faqs: [
      {
        q: "Should I upload the front and back of my Spanish birth or marriage certificate?",
        answerText:
          "Yes! Many civil registry certificates and apostilles contain stamps, marginal annotations, or QR verification notes on the reverse side. Be sure to include both sides so our certified translation is 100% complete for USCIS.",
      },
      {
        q: "Will USCIS accept a digital PDF of my Spanish to English translation?",
        answerText:
          "Yes. Under 8 CFR § 103.2(b)(3), USCIS accepts printed copies of our signed digital PDF certificate without requiring notarization or physical mail.",
      },
      {
        q: "How much does it cost to translate a 1-page Acta de Nacimiento?",
        answerText: `A standard 1-page birth or marriage certificate costs exactly $${PRICING.pricePerPage.toFixed(2)} total with 24-hour digital delivery and our signed Certificate of Translation Accuracy included.`,
      },
    ],
  },
];

export const LANGUAGE_LANDING_MAP: Record<string, LanguageLandingConfig> = Object.fromEntries(
  LANGUAGE_LANDINGS.map((cfg) => [cfg.slug, cfg])
);
