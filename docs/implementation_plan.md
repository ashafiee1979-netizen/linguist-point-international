# Linguist Point International — Business & Technical Launch Roadmap

**Updated:** November 10, 2026  
**Repository:** `ashafiee1979-netizen/linguist-point-international` (`main` — commit `f230c04`)  
**Codebase Readiness Verdict:** **READY FOR DEPLOYMENT** (`232/232` Live HTTP QA checks, `27/27` Security & Pricing tests, `21/21` Next.js routes built cleanly)

---

## 🚦 Executive Launch Readiness Matrix

| Domain | Status | Launch Readiness Summary |
| :--- | :--- | :--- |
| **Website UI & Mobile UX** | ✅ Complete | SSR homepage + responsive mobile (`100dvh`, `env(safe-area-inset-bottom)`, 16px iOS zoom prevention) & iPad alignment. |
| **SEO & Google Ads Pages** | ✅ Complete | **12 public indexable routes**, JSON-LD schemas (`ProfessionalService`, `Service`, `FAQPage`), self-referencing canonicals, and `/sitemap.xml`. |
| **Regulatory & Marketing Copy** | ✅ Complete | Leads with `8 CFR § 103.2(b)(3)` + `8 CFR § 204.2`, accurate launch SLAs, `RFE response translation`, and `VRI & OPI interpretation`. |
| **Analytics & Conversion Hooks** | ✅ Ready | GA4 & Google Ads event tracking (`begin_checkout`, `order_submitted`, `rfp_submitted`, `chat_order_cta_click`) ready for IDs. |
| **Cloud Hosting, DNS & DB** | ⏳ Launch Action | Connect Vercel + custom domain DNS (`A`/`CNAME`) + managed PostgreSQL (`DATABASE_URL`). |
| **Email, File Storage & Payments** | ⏳ Launch Action | Configure business email mailboxes (`intake@`, `support@`), SPF/DKIM/DMARC, durable S3/R2 or email file delivery, and live Stripe invoices. |
| **Legal, Operations & Ads** | ⏳ Business Action | Finalize Privacy/Terms pages, Certificate of Accuracy signatory SOPs, notary/linguist coverage, and Google Ads Wave 1 launch. |

---

# Part I: Technical Website Launch Plan

## Phase T1: Hosting, Custom Domain & DNS Configuration
1. **Deploy on Vercel (Recommended Next.js Host):**
   - Connect GitHub repository `ashafiee1979-netizen/linguist-point-international` (branch `main`).
   - Framework Preset: **Next.js** (`npm run build` / `.next`).
2. **Custom Domain DNS Records (GoDaddy / Namecheap / Cloudflare):**
   - Point apex domain (`@`) with `A` record to `76.76.21.21`.
   - Point `www` subdomain with `CNAME` record to `cname.vercel-dns.com`.
   - Enable automatic Let's Encrypt HTTPS/SSL and set a clean `301`/`308` redirect between `www` and apex so search engines index one canonical host.
3. **Add Email Authentication DNS Records (Critical Before Sending Orders):**
   - Configure **SPF**, **DKIM**, and **DMARC** TXT records alongside MX records for Google Workspace / Microsoft 365 so automated quotes and Stripe invoices to clients do not land in Spam.

## Phase T2: Production Environment Variables & Persistence
Configure these variables in the Vercel dashboard (Production & Preview as needed):
- `NEXT_PUBLIC_APP_URL="https://linguistpoint.com"` *(drives canonicals, OpenGraph, and `/sitemap.xml`)*
- `ADMIN_API_KEY` *(strong secret protecting `/api/reviews/moderate`)*
- `NODE_ENV="production"`
- `ENABLE_TEST_ORDERS="false"` *(ensures demo test orders are never seeded in production)*
- `DATABASE_URL` *(Managed PostgreSQL via **Neon** or **Supabase**, then run `npx prisma db push` so orders, reviews, and RFPs persist permanently)*
- `NEXT_PUBLIC_GA_ID` & `NEXT_PUBLIC_GOOGLE_ADS_ID` *(activates `gtag.js` conversion tracking across the funnel)*
- *(Optional)* `OPENAI_API_KEY` *(enables LLM responses in `ChatConcierge`; otherwise runs deterministic zero-cost FAQ engine)*

## Phase T3: Serverless File Storage, Order Alerts & Chat Hardening
- **Durable Document Intake:** Because serverless functions use ephemeral local disks, upgrade `/api/orders` before scaling paid traffic so uploaded PDFs/images are saved directly to **Cloudflare R2 / AWS S3** (encrypted private bucket) and/or dispatched via **Resend / SendGrid** directly to `intake@linguistpoint.com` with an automated `LP-XXXXXX` receipt email to the customer.
- **Stripe Invoicing / Checkout:** Connect live Stripe keys or automated Stripe Payment Link creation after staff inspects document legibility and word count.
- **Distributed Rate Limiting (Scale Guard):** Once traffic scales across multiple serverless instances, move the in-memory sliding-window rate limiter in `lib/rate-limit.ts` to **Upstash Redis**.

## Phase T4: Search Indexing, Analytics Verification & Monitoring
1. **Google Search Console:** Verify domain ownership via DNS TXT record and submit `https://linguistpoint.com/sitemap.xml` (contains all 12 core URLs).
2. **Rich Results & Tag QA:**
   - Test `/` and `/uscis-certified-translation` in Google Rich Results Test (`ProfessionalService`, `Service`, `FAQPage`).
   - Use Google Tag Assistant / GA4 DebugView during a live test order to confirm `begin_checkout`, `order_submitted`, `rfp_submitted`, and `chat_order_cta_click` events fire cleanly.
3. **Monitoring & Uptime:** Enable Vercel Analytics / Speed Insights and configure uptime checks (Better Stack / UptimeRobot) on `/` and `/api/reviews`.

---

# Part II: Business, Operations & Go-To-Market Plan

## 1. Corporate Identity, Communications & Legal Compliance
- **Official Mailboxes & Routing:** Provision live inboxes for `support@linguistpoint.com` and `intake@linguistpoint.com`, and verify live call routing + voicemail greetings on `+1 (800) 770-2305` (including Account Services `Ext. 2` for immigration law firms).
- **WhatsApp Business Escalation (Optional High-ROI Upgrade):** Connect the concierge chat widget to a dedicated WhatsApp Business number so urgent immigration applicants can snap document photos or ask custom questions directly.
- **Legal Policies & Standalone Trust Pages:** Before scaling paid ads, publish standalone pages for **Terms of Service**, **Privacy Policy (HIPAA / GDPR data retention & purge policy)**, and **100% USCIS Acceptance Guarantee**, matching the footer links and Google Ads transparency requirements.
- **Insurance & Entity Standing:** Verify E&O / Professional Liability insurance coverage explicitly covers Linguist Point International alongside parent entities (**PUL Global Partners** and **PUL Consulting Services**), and confirm active standing of ATA Corporate Membership **#274892**.
- **Review Policy Compliance:** Maintain existing separation between sample `Representative Case` entries and post-delivery `Verified Client Order` reviews in accordance with FTC endorsement guidelines.

## 2. Translation Fulfillment SOP & Quality Assurance
- **Step 1 — Intake Triage (SLA: 1–2 Business Hours):**
  - Inspect uploaded files for legibility, back-page stamps/apostilles, and 250-word-per-page accuracy.
  - **Passport Spelling Verification:** Confirm exact Latin spelling from the client's passport/I-94 for right-to-left scripts (`Persian`, `Dari`, `Pashto`, `Urdu`, `Arabic`) prior to finalizing translations.
  - Send itemized Stripe payment link referencing `LP-XXXXXX`.
- **Step 2 — Dual-Linguist Production & Certification:**
  - Route to vetted native translators + senior editor/QA checker.
  - Attach signed **Certificate of Translation Accuracy** on corporate letterhead citing **`8 CFR § 103.2(b)(3)`** (and `8 CFR § 204.2(a)(1)(iii)` where applicable), ATA Member `#274892`, and strict `[illegible]` brackets where source text is obscured.
- **Step 3 — Express Rush, Notarization & Physical Shipping:**
  - Maintain standby linguist coverage for **12-Hour Priority Express Rush** (`+$14.95`) and **USCIS RFE** deadlines.
  - Keep a commissioned Notary Public (or RON e-notary) and USPS Priority Mail / FedEx wet-ink printing workflow ready for clients selecting Notarization (`+$19.95`) or Physical Hard Copy (`+$12.50`).

## 3. Pricing, Margins & B2B Billing Controls
- **Retail Pricing Guardrails:** Monitor net margins after translator payout and Stripe processing fees (`2.9% + $0.30`) on single-page `$19.95` orders vs. bundled multi-page orders and the `LPGLOBAL20` (`20% off $200+`) promo code.
- **Immigration Law Firm Net-30 Governance:** Establish a short B2B Master Services Agreement (MSA) + credit check/billing contact verification before extending **Monthly Consolidated Net-30 Invoicing** and up to 30% volume tiers.

## 4. Phased Customer Acquisition & Google Ads Rollout
- **Wave 1 — High-ROI, Lower-CPC Language Corridors:**
  Launch tight, exact/phrase-match Google Ads ad groups pointing directly to their message-matched pages:
  - `/languages/persian-farsi` (*Shenasnameh*, Persian birth certificate, Farsi USCIS translation)
  - `/languages/dari` (*Tazkira*, SIV, Dari certified translation)
  - `/languages/pashto` (*Tazkira*, asylum/SIV, Pashto certified translation)
  - `/languages/urdu` (*Nikahnama*, NADRA certificates)
  - `/languages/arabic` & `/languages/ukrainian`
- **Wave 2 — High-Intent Service Verticals:**
  - `/uscis-certified-translation` (`USCIS certified translation`, `birth certificate translation for USCIS`, `I-485`, `RFE translation`)
  - `/wes-academic-translation` (`WES certified translation`, `ECE transcript translation`)
  - `/languages/spanish` *(monitor CPA closely as CPC is highest in Spanish)*
- **Wave 3 — B2B Law Firm Outreach & Review Flywheel:**
  - Direct LinkedIn/email outreach and search ads targeting managing immigration attorneys to `/immigration-law-firms` (highlighting 12h RFE SLA, Net-30 invoicing, and VRI & OPI interpretation via PUL).
  - Trigger an automated follow-up email 24 hours post-delivery inviting every satisfied client to unlock a **Verified Client Order** review using their `LP-XXXXXX` order code on `/#reviews`.

---

## ✅ Master Go-Live Execution Checklist

### Technical Launch
- [ ] Link `ashafiee1979-netizen/linguist-point-international` to Vercel
- [ ] Point DNS `A` (`76.76.21.21`), `CNAME` (`www -> cname.vercel-dns.com`), MX, SPF, DKIM, and DMARC records
- [ ] Set `NEXT_PUBLIC_APP_URL`, `ADMIN_API_KEY`, `DATABASE_URL`, `NEXT_PUBLIC_GA_ID`, and `NEXT_PUBLIC_GOOGLE_ADS_ID`
- [ ] Run `npx prisma db push` against production PostgreSQL
- [ ] Configure S3/R2 bucket or Resend file dispatch to `intake@linguistpoint.com` + Stripe invoice links
- [ ] Verify `/sitemap.xml` in Google Search Console & test live GA4/Ads events

### Business Launch
- [ ] Activate `support@linguistpoint.com`, `intake@linguistpoint.com`, and `+1 (800) 770-2305` call routing
- [ ] Publish standalone `/terms`, `/privacy`, and `/guarantee` compliance pages
- [ ] Finalize Certificate of Accuracy letterhead, Notary workflow, and Law Firm MSA / Net-30 onboarding packet
- [ ] Place an end-to-end live penny/test order on mobile & desktop through payment and email delivery
- [ ] Launch Wave 1 Google Ads campaigns on `/languages/*` corridors
