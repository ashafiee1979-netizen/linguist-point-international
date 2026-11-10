"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import type { OrderDraft } from "@/lib/order";
import { useOrderModalOptional } from "@/components/OrderExperienceContext";

interface LandingOrderCtaProps {
  label: string;
  draft?: Partial<OrderDraft>;
  variant?: "primary" | "amber" | "outline";
  className?: string;
}

export const LandingOrderCta: React.FC<LandingOrderCtaProps> = ({
  label,
  draft,
  variant = "primary",
  className = "",
}) => {
  const orderCtx = useOrderModalOptional();

  const styles =
    variant === "amber"
      ? "bg-[#f59e0b] hover:bg-[#d97706] text-slate-950 shadow-md hover:shadow-lg"
      : variant === "outline"
        ? "bg-white border-2 border-[#173d40] text-[#173d40] hover:bg-[#173d40] hover:text-white"
        : "bg-[#173d40] hover:bg-[#123032] text-white shadow-md hover:shadow-lg";

  return (
    <button
      type="button"
      onClick={() => orderCtx?.openOrder(draft)}
      className={`font-extrabold py-3.5 px-7 rounded-xl inline-flex items-center justify-center gap-2 transition-all active:scale-98 text-sm ${styles} ${className}`}
    >
      <span>{label}</span>
      <ArrowRight className="w-4 h-4 flex-shrink-0" strokeWidth={2.25} />
    </button>
  );
};
