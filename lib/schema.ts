import { SITE } from "./site";
import { PRICING } from "./pricing";
import type { FaqEntry } from "./faqs";

export function getBaseUrl(): string {
  return process.env.NEXT_PUBLIC_APP_URL || "https://linguistpoint.com";
}

export function buildOrganizationSchema() {
  const baseUrl = getBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "Organization"],
    "@id": `${baseUrl}/#organization`,
    name: SITE.name,
    url: baseUrl,
    logo: `${baseUrl}/assets/logo-horizontal-cropped.png`,
    image: `${baseUrl}/assets/logo-horizontal-cropped.png`,
    telephone: SITE.phone,
    email: SITE.email,
    priceRange: `$${PRICING.standardMinimum.toFixed(0)} - $${PRICING.pricePerPage.toFixed(2)}+`,
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Place", name: "Worldwide" },
    ],
    memberOf: {
      "@type": "Organization",
      name: "American Translators Association (ATA)",
      identifier: SITE.ataMemberNumber,
    },
    parentOrganization: [
      { "@type": "Organization", name: "PUL Global Partners" },
      { "@type": "Organization", name: "PUL Consulting Services" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Certified & Professional Translation Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "USCIS Certified Document Translation",
            description:
              "8 CFR § 103.2(b)(3) USCIS-compliant certified translation with signed Certificate of Translation Accuracy and 24-hour digital PDF delivery.",
            serviceType: "Certified Document Translation",
          },
          price: PRICING.pricePerPage.toFixed(2),
          priceCurrency: "USD",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: PRICING.pricePerPage.toFixed(2),
            priceCurrency: "USD",
            unitText: "per 250-word page",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Standard Commercial & Technical Document Translation",
            description:
              "Editable human translation in DOCX, XLSX, and PPTX formats preserving original layout for business, legal, and corporate use.",
            serviceType: "Standard Document Translation",
          },
          price: PRICING.pricePerWord.toFixed(2),
          priceCurrency: "USD",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: PRICING.pricePerWord.toFixed(2),
            priceCurrency: "USD",
            unitText: `per word ($${PRICING.standardMinimum.toFixed(2)} minimum)`,
          },
        },
      ],
    },
  };
}

export function buildFaqSchema(faqs: FaqEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answerText,
      },
    })),
  };
}

export function buildServicePageSchema(params: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  faqs: FaqEntry[];
  breadcrumbLabel: string;
  parentBreadcrumb?: { label: string; path: string };
  price?: string;
  unitText?: string;
}) {
  const baseUrl = getBaseUrl();
  const pageUrl = `${baseUrl}${params.path}`;

  const breadcrumbItems: Array<{ "@type": string; position: number; name: string; item: string }> = [
    { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
  ];

  if (params.parentBreadcrumb) {
    breadcrumbItems.push({
      "@type": "ListItem",
      position: 2,
      name: params.parentBreadcrumb.label,
      item: `${baseUrl}${params.parentBreadcrumb.path}`,
    });
  }

  breadcrumbItems.push({
    "@type": "ListItem",
    position: breadcrumbItems.length + 1,
    name: params.breadcrumbLabel,
    item: pageUrl,
  });

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: params.name,
        description: params.description,
        url: pageUrl,
        serviceType: params.serviceType,
        provider: {
          "@type": "ProfessionalService",
          name: SITE.name,
          url: baseUrl,
          telephone: SITE.phone,
          email: SITE.email,
        },
        areaServed: { "@type": "Country", name: "United States" },
        ...(params.price
          ? {
              offers: {
                "@type": "Offer",
                price: params.price,
                priceCurrency: "USD",
                ...(params.unitText
                  ? {
                      priceSpecification: {
                        "@type": "UnitPriceSpecification",
                        price: params.price,
                        priceCurrency: "USD",
                        unitText: params.unitText,
                      },
                    }
                  : {}),
              },
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbItems,
      },
      {
        "@type": "FAQPage",
        mainEntity: params.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answerText,
          },
        })),
      },
    ],
  };
}
