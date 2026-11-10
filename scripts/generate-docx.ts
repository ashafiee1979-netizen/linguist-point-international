import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  Table,
  TableRow,
  TableCell,
  WidthType,
  AlignmentType,
  ShadingType,
} from "docx";
import * as fs from "fs";
import * as path from "path";

function bullet(label: string, text: string): Paragraph {
  return new Paragraph({
    children: [
      new TextRun({ text: `• ${label}: `, bold: true }),
      new TextRun(text),
    ],
    spacing: { after: 100 },
  });
}

async function generate() {
  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          new Paragraph({
            text: "Linguist Point International",
            heading: HeadingLevel.TITLE,
            alignment: AlignmentType.CENTER,
            spacing: { after: 120 },
          }),
          new Paragraph({
            text: "Business & Technical Production Launch Roadmap",
            heading: HeadingLevel.HEADING_1,
            alignment: AlignmentType.CENTER,
            spacing: { after: 200 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: "Updated: November 10, 2026 | Verified QA: 232/232 HTTP Checks & 27/27 Tests Passing | Target: Live Custom Domain",
                italics: true,
                color: "555555",
              }),
            ],
            alignment: AlignmentType.CENTER,
            spacing: { after: 360 },
          }),

          // 1. Readiness Assessment
          new Paragraph({
            text: "1. Executive Readiness Matrix",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 200, after: 140 },
          }),
          new Paragraph({
            children: [
              new TextRun(
                "This roadmap combines the technical deployment steps and business/operational readiness requirements to launch Linguist Point International publicly on your custom domain (linguistpoint.com) and scale paid customer acquisition."
              ),
            ],
            spacing: { after: 180 },
          }),

          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    children: [new Paragraph({ children: [new TextRun({ text: "Workstream", bold: true, color: "FFFFFF" })] })],
                    shading: { type: ShadingType.CLEAR, fill: "0F172A" },
                  }),
                  new TableCell({
                    children: [new Paragraph({ children: [new TextRun({ text: "Status", bold: true, color: "FFFFFF" })] })],
                    shading: { type: ShadingType.CLEAR, fill: "0F172A" },
                  }),
                  new TableCell({
                    children: [new Paragraph({ children: [new TextRun({ text: "Readiness Summary", bold: true, color: "FFFFFF" })] })],
                    shading: { type: ShadingType.CLEAR, fill: "0F172A" },
                  }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph("Frontend, Mobile & iPad UX")] }),
                  new TableCell({ children: [new Paragraph("100% Complete")] }),
                  new TableCell({ children: [new Paragraph("SSR homepage, 100dvh order modal, safe-area insets, and 16px iOS zoom guard verified.")] }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph("SEO, Schema & Ad Pages")] }),
                  new TableCell({ children: [new Paragraph("100% Complete")] }),
                  new TableCell({ children: [new Paragraph("12 indexable routes (USCIS, WES, Law Firms, 7 Languages), JSON-LD schemas, and sitemap.xml.")] }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph("Regulatory Copy & Tracking")] }),
                  new TableCell({ children: [new Paragraph("100% Complete")] }),
                  new TableCell({ children: [new Paragraph("8 CFR 103.2(b)(3) citations, RFE/VRI/OPI keywords, GA4 & Google Ads conversion funnel hooks.")] }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph("QA & Security Verification")] }),
                  new TableCell({ children: [new Paragraph("Passing (100%)")] }),
                  new TableCell({ children: [new Paragraph("232/232 live HTTP/SEO/API checks, 27/27 unit tests, 21/21 Next.js routes built cleanly.")] }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph("Hosting, DNS & PostgreSQL")] }),
                  new TableCell({ children: [new Paragraph("Launch Action")] }),
                  new TableCell({ children: [new Paragraph("Connect Vercel, point DNS A/CNAME + SPF/DKIM/DMARC, and configure managed PostgreSQL.")] }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph("File Storage, Email & Payments")] }),
                  new TableCell({ children: [new Paragraph("Launch Action")] }),
                  new TableCell({ children: [new Paragraph("Configure S3/R2 or Resend file dispatch to intake@, plus live Stripe invoice/checkout links.")] }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph("Business Ops, Legal & Ads")] }),
                  new TableCell({ children: [new Paragraph("Business Action")] }),
                  new TableCell({ children: [new Paragraph("Publish /terms, /privacy, /guarantee pages; finalize translator/notary SOPs and Wave 1 Ads.")] }),
                ],
              }),
            ],
          }),

          // Part I: Technical Launch
          new Paragraph({
            text: "2. Part I: Technical Website Launch Plan",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 360, after: 140 },
          }),

          new Paragraph({
            text: "Phase T1: Cloud Hosting, Custom Domain & DNS Setup",
            heading: HeadingLevel.HEADING_3,
            spacing: { before: 120, after: 80 },
          }),
          bullet("Vercel Hosting", "Link GitHub repo ashafiee1979-netizen/linguist-point-international (branch main) to Vercel."),
          bullet("Domain DNS", "Configure A record (@ -> 76.76.21.21) and CNAME record (www -> cname.vercel-dns.com) with automatic Let's Encrypt HTTPS and canonical domain redirect."),
          bullet("Email Deliverability DNS", "Configure MX, SPF, DKIM, and DMARC records for support@ and intake@ mailboxes so client quotes and invoices never trigger spam filters."),

          new Paragraph({
            text: "Phase T2: Production Environment Variables & Database Persistence",
            heading: HeadingLevel.HEADING_3,
            spacing: { before: 140, after: 80 },
          }),
          bullet("Required Core Vars", "Set NEXT_PUBLIC_APP_URL=https://linguistpoint.com, ADMIN_API_KEY (strong secret), NODE_ENV=production, and ENABLE_TEST_ORDERS=false."),
          bullet("PostgreSQL (DATABASE_URL)", "Provision managed PostgreSQL on Neon.tech or Supabase and execute 'npx prisma db push' so orders, verified reviews, and RFPs persist permanently."),
          bullet("Analytics & Optional AI", "Set NEXT_PUBLIC_GA_ID and NEXT_PUBLIC_GOOGLE_ADS_ID to activate gtag funnel tracking; optionally set OPENAI_API_KEY for LLM chat concierge replies."),

          new Paragraph({
            text: "Phase T3: Durable Document Storage, Notifications & Scale Guard",
            heading: HeadingLevel.HEADING_3,
            spacing: { before: 140, after: 80 },
          }),
          bullet("Durable Uploads", "Replace ephemeral serverless local disk writes (.data/uploads/) with private Cloudflare R2 / AWS S3 object storage or encrypted email attachment dispatch via Resend to intake@linguistpoint.com."),
          bullet("Automated Customer Receipts & Stripe", "Send instant LP-XXXXXX confirmation emails to applicants and pair staff review with live Stripe payment links or Checkout sessions."),
          bullet("Distributed Rate Limiter", "Migrate lib/rate-limit.ts from process-local memory to Upstash Redis when scaling across serverless instances."),

          new Paragraph({
            text: "Phase T4: Search Console Indexing & Conversion Testing",
            heading: HeadingLevel.HEADING_3,
            spacing: { before: 140, after: 80 },
          }),
          bullet("Google Search Console", "Verify domain ownership and submit https://linguistpoint.com/sitemap.xml (covers all 12 public routes)."),
          bullet("Rich Results & Funnel QA", "Validate ProfessionalService / Service / FAQPage schemas and verify begin_checkout, order_submitted, rfp_submitted, and chat_order_cta_click in GA4 DebugView."),

          // Part II: Business Launch
          new Paragraph({
            text: "3. Part II: Business, Operations & Go-To-Market Plan",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 360, after: 140 },
          }),

          new Paragraph({
            text: "B1. Corporate Communications, Legal Policies & Trust",
            heading: HeadingLevel.HEADING_3,
            spacing: { before: 120, after: 80 },
          }),
          bullet("Live Desk & Phones", "Activate mailboxes for support@linguistpoint.com and intake@linguistpoint.com plus call routing on +1 (800) 770-2305 (Account Services Ext. 2). Consider WhatsApp Business click-to-chat escalation in the concierge."),
          bullet("Standalone Legal Pages", "Publish dedicated /terms, /privacy (HIPAA/GDPR retention & purge policy), and /guarantee pages linked from the footer before scaling ad spend."),
          bullet("Insurance & Accreditation", "Confirm E&O / Professional Liability insurance explicitly covers Linguist Point International alongside parent entities (PUL Global Partners / PUL Consulting Services) and verify ATA Member #274892 standing."),

          new Paragraph({
            text: "B2. Fulfillment SOP, Quality Control & Notary Logistics",
            heading: HeadingLevel.HEADING_3,
            spacing: { before: 140, after: 80 },
          }),
          bullet("1-2 Hour Intake Triage", "Inspect legibility, verify reverse-side stamps/apostilles, confirm 250 words/page count, and validate passport spelling for right-to-left scripts before invoicing."),
          bullet("Dual-Linguist Certification", "Maintain standby native linguists + proofreaders across Persian (Farsi), Dari, Pashto, Urdu, Arabic, Ukrainian, and Spanish for 24h standard and 12h Express Rush / USCIS RFE deadlines."),
          bullet("Notary & Hard Copy Mail", "Maintain commissioned Notary Public (or RON e-notary) and USPS Priority Mail / FedEx shipping workflows for notarized (+$19.95) and wet-ink (+$12.50) add-ons."),

          new Paragraph({
            text: "B3. Pricing Margins & Immigration Law Firm Billing",
            heading: HeadingLevel.HEADING_3,
            spacing: { before: 140, after: 80 },
          }),
          bullet("Unit Economics", "Track per-order translator payouts and Stripe fees (2.9% + $0.30) on single-page $19.95 retail orders, bundles, and LPGLOBAL20 promo orders."),
          bullet("Net-30 Controls", "Require a signed Master Services Agreement (MSA) and AP contact verification before extending consolidated Net-30 invoicing to immigration law firms."),

          new Paragraph({
            text: "B4. Phased Google Ads & Organic Rollout",
            heading: HeadingLevel.HEADING_3,
            spacing: { before: 140, after: 80 },
          }),
          bullet("Wave 1 — Low-CPC Language Corridors", "Target exact/phrase search terms directly to /languages/persian-farsi, /languages/dari, /languages/pashto, /languages/urdu, /languages/arabic, and /languages/ukrainian."),
          bullet("Wave 2 — Intent Service Pages", "Target USCIS birth/marriage/RFE terms to /uscis-certified-translation, WES/ECE transcript terms to /wes-academic-translation, and Spanish queries with tight CPA caps."),
          bullet("Wave 3 — Law Firm B2B & Review Flywheel", "Outreach to immigration attorneys to /immigration-law-firms (RFE SLA, Net-30, VRI/OPI interpreting via PUL), plus automated 24h post-delivery emails inviting verified reviews with LP-XXXXXX order codes."),

          // Checklist
          new Paragraph({
            text: "4. Master Pre-Launch Checklist",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 300, after: 140 },
          }),
          new Paragraph({
            children: [
              new TextRun("[X] TypeScript typecheck (0 errors), 27/27 automated tests, 232/232 live HTTP QA checks\n"),
              new TextRun("[X] 12 SSR/SSG SEO & Google Ads landing pages + JSON-LD schemas + sitemap.xml\n"),
              new TextRun("[ ] Deploy to Vercel & point DNS (A, CNAME, MX, SPF, DKIM, DMARC)\n"),
              new TextRun("[ ] Set NEXT_PUBLIC_APP_URL, ADMIN_API_KEY, DATABASE_URL, NEXT_PUBLIC_GA_ID, NEXT_PUBLIC_GOOGLE_ADS_ID\n"),
              new TextRun("[ ] Wire S3/R2 or Resend file delivery + Stripe payment links\n"),
              new TextRun("[ ] Publish standalone /terms, /privacy, and /guarantee pages\n"),
              new TextRun("[ ] Place end-to-end live test order on custom domain before launching Wave 1 Ads"),
            ],
            spacing: { after: 200 },
          }),
        ],
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  const rootOutPath = path.join(process.cwd(), "Linguist_Point_Implementation_Plan.docx");
  const docsOutPath = path.join(process.cwd(), "docs", "Linguist_Point_Implementation_Plan.docx");
  fs.writeFileSync(rootOutPath, buffer);
  fs.writeFileSync(docsOutPath, buffer);
  console.log("Successfully generated:", rootOutPath);
  console.log("Successfully generated:", docsOutPath);
}

generate().catch(console.error);
