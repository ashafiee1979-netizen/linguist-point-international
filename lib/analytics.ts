import type { ServiceType } from "@/lib/pricing";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function fireGtagEvent(eventName: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  try {
    window.gtag("event", eventName, params || {});
  } catch {
    // Ignore analytics errors if blocked by browser privacy extensions
  }
}

export function trackBeginCheckout(params: {
  value: number;
  serviceType: ServiceType;
  sourceLanguage?: string;
  targetLanguage?: string;
}) {
  const payload = {
    currency: "USD",
    value: Number(params.value.toFixed(2)),
    service_type: params.serviceType,
    source_language: params.sourceLanguage || "unspecified",
    target_language: params.targetLanguage || "English",
  };
  fireGtagEvent("begin_checkout", payload);
  fireGtagEvent("open_order_modal", payload);
}

export function trackOrderSubmitted(params: {
  orderNumber: string;
  value: number;
  serviceType: ServiceType;
  sourceLanguage: string;
  targetLanguage: string;
}) {
  const payload = {
    transaction_id: params.orderNumber,
    currency: "USD",
    value: Number(params.value.toFixed(2)),
    service_type: params.serviceType,
    source_language: params.sourceLanguage,
    target_language: params.targetLanguage,
  };
  fireGtagEvent("generate_lead", payload);
  fireGtagEvent("order_submitted", payload);
}

export function trackRfpSubmitted(params: {
  referenceNumber: string;
  volumeScope?: string;
  targetLanguages?: string;
}) {
  const payload = {
    transaction_id: params.referenceNumber,
    volume_scope: params.volumeScope || "unspecified",
    target_languages: params.targetLanguages || "unspecified",
  };
  fireGtagEvent("rfp_submitted", payload);
  fireGtagEvent("generate_lead", { ...payload, lead_type: "enterprise_rfp" });
}

export function trackChatOrderCtaClick(params: {
  label: string;
  serviceType?: ServiceType;
  sourceLanguage?: string;
}) {
  fireGtagEvent("chat_order_cta_click", {
    cta_label: params.label,
    service_type: params.serviceType || "certified",
    source_language: params.sourceLanguage || "unspecified",
  });
}
