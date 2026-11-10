import { PRICING } from "./pricing";

export interface FaqEntry {
  q: string;
  /** Plain-text answer used in FAQPage JSON-LD and accessible fallbacks. */
  answerText: string;
}

export const HOME_FAQS: FaqEntry[] = [
  {
    q: "What is an official Certified Translation, and what is included in my order?",
    answerText:
      "An official certified translation is a complete, word-for-word translation of your original document performed by an accredited professional linguist, accompanied by a formal, sworn Certificate of Translation Accuracy on official corporate letterhead. The certificate is signed by an authorized company official under penalty of perjury, bearing our corporate seal, contact credentials, and formal attestation certifying translator fluency and document completeness. It is delivered in high-resolution, secure PDF format formatted to replicate the visual layout, stamps, and seal placements of the original document.",
  },
  {
    q: "What are the terms and conditions of your 100% USCIS Acceptance Guarantee?",
    answerText:
      "We unconditionally guarantee that your certified translation will be accepted by U.S. Citizenship and Immigration Services (USCIS) under federal regulation 8 CFR § 103.2(b)(3) (and 8 CFR § 204.2(a)(1)(iii) for family-based petitions). In the rare event that USCIS requests clarification (RFE) regarding the translation, our legal compliance team delivers urgent RFE response translation and re-certified documentation at zero charge within 12 hours. If USCIS issues a rejection solely and directly attributable to our translation, we will issue an immediate 100% full refund. Legal Disclaimer: Clients must submit clear, legible source documents. Our guarantee applies strictly to our translation accuracy; we do not verify or warrant the legal validity or authenticity of the underlying foreign original document issued by third-party authorities.",
  },
  {
    q: "Does USCIS require Notarized Translations, or is Certification sufficient?",
    answerText: `Under federal regulation 8 CFR § 103.2(b)(3) (as well as 8 CFR § 204.2), USCIS does not require translations to be notarized; a signed and stamped Certificate of Translation Accuracy from an established translation agency is completely sufficient. However, notarization is legally mandated by specific foreign consulates, apostille authorities, judicial courts, and certain state DMVs. We provide optional notary public acknowledgment seals on all language pairs for $${PRICING.notarizationFee.toFixed(2)}, which can be selected with one click during ordering.`,
  },
  {
    q: "How is the document page count calculated? (The 250 Words-per-Page Rule)",
    answerText:
      "In accordance with American Translators Association (ATA) and international industry standards, a standard translation page is legally defined as up to 250 words (including numbers, titles, and abbreviations). Standard vital records — such as single-page birth certificates, marriage certificates, driver's licenses, and diplomas — virtually always qualify as 1 page each. If an individual physical sheet contains dense text exceeding 250 words (such as multi-column legal contracts or academic syllabi), the page count is calculated based on total words divided by 250. This legally protects both parties and ensures transparent, predictable billing.",
  },
  {
    q: "How are confidential documents, financial records, and medical data protected?",
    answerText:
      "We enforce strict enterprise data protection protocols. All uploads and downloads are encrypted using 256-bit bank-grade SSL encryption in transit and at rest. Every linguist, editor, and account manager is bound by strict, bilateral Non-Disclosure Agreements (NDAs). Our systems are fully HIPAA-aligned for medical records and GDPR-compliant for European personal data. Upon order completion and statutory retention expiry, documents can be permanently purged from our servers upon client request.",
  },
  {
    q: "Can you evaluate academic credentials or convert foreign GPA/grades to the US scale?",
    answerText:
      "As an accredited translation agency, our legal statutory scope is to provide exact, word-for-word certified translations of your foreign diplomas, transcripts, and course descriptions. We preserve the original grading scales, credits, and terminology exactly as issued. In accordance with U.S. federal and state regulations, grade conversions and credential equivalence evaluations must be conducted by an authorized credential evaluation service (such as WES, ECE, or Josef Silny). Our certified translations are format-engineered to be 100% accepted by all NACES-member credential evaluators.",
  },
  {
    q: "How do you handle handwritten, degraded, blurred, or illegible text?",
    answerText:
      "To maintain legal truthfulness and regulatory compliance under penalty of perjury, translators are prohibited by federal standards from guessing or fabricating illegible words. Any portion of a document that is obscured, physically torn, blurred, or illegible due to poor scan quality is formally noted in brackets as [illegible] or [seal illegible]. If your original document contains faint handwriting or damaged sections, we strongly advise providing a higher-resolution scan or clarifying notes when placing your order.",
  },
  {
    q: "What is the difference between Certified Translation and Standard Translation?",
    answerText: `Certified Translations ($${PRICING.pricePerPage.toFixed(2)}/page) are non-editable, tamper-evident PDF documents issued with our signed & stamped Certificate of Accuracy, specifically tailored for official, governmental, legal, and academic bodies. Standard Translations ($${PRICING.pricePerWord.toFixed(2)}/word) are delivered in editable formats (DOCX, XLSX, PPTX) preserving visual layout, designed for business contracts, employee handbooks, websites, marketing materials, and personal correspondence where formal certification is not required.`,
  },
  {
    q: "What is your cancellation and refund policy?",
    answerText:
      "You may cancel your order for a 100% full refund at any time prior to translator assignment and commencement of work. Because human translation is an intensive custom professional service, once a native linguist has begun translating your document, cancellations are subject to a pro-rated fee corresponding to the work already performed. If an order is delivered and contains any linguistic discrepancies, we provide free unlimited revisions until it meets your complete satisfaction.",
  },
  {
    q: "Do I need to mail my physical original documents, and will USCIS accept electronic copies?",
    answerText:
      "No, you do not need to mail your original documents. You can simply upload a clear digital scan or high-resolution smartphone photo (PDF, JPG, PNG). USCIS, WES, and virtually all modern regulatory agencies officially accept electronic copies of certified translations. If you need physical hard copies bearing original wet-ink signatures and embossed notary stamps (for apostille or court presentations), we offer 2-Day Priority Mail and Overnight FedEx shipping.",
  },
];
