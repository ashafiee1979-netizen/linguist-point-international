import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { SITE } from "@/lib/site";
import "./globals.css";

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://linguistpoint.com";
const siteTitle =
  "USCIS Certified Translation | $19.95/Page & 24-Hour Delivery | Linguist Point International";
const siteDescription =
  "8 CFR § 103.2(b)(3) USCIS certified translations at $19.95/page with 24-hour turnaround. Official birth & marriage certificates, WES academic transcripts in Persian (Farsi), Dari, Pashto, Urdu, Arabic, Spanish & 65+ languages.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#173d40",
};

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: siteTitle,
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    url: "/",
    title: siteTitle,
    description: siteDescription,
    locale: "en_US",
    images: [
      {
        url: "/assets/logo-horizontal-cropped.png",
        alt: `${SITE.name} — USCIS Certified Translation Services`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/assets/logo-horizontal-cropped.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();
  const googleAdsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim();
  const primaryTagId = gaId || googleAdsId;

  return (
    <html lang="en">
      <body className="font-sans antialiased text-slate-800 bg-white w-full">
        {children}

        {primaryTagId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryTagId)}`}
              strategy="afterInteractive"
            />
            <Script id="google-gtag-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                ${gaId ? `gtag('config', ${JSON.stringify(gaId)});` : ""}
                ${googleAdsId ? `gtag('config', ${JSON.stringify(googleAdsId)});` : ""}
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
