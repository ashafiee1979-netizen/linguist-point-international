import React from "react";
import { ChevronDown } from "lucide-react";
import type { FaqEntry } from "@/lib/faqs";

interface LandingFaqListProps {
  faqs: FaqEntry[];
}

export const LandingFaqList: React.FC<LandingFaqListProps> = ({ faqs }) => {
  return (
    <div className="space-y-3">
      {faqs.map((item, idx) => (
        <details
          key={item.q}
          open={idx === 0}
          className="group bg-white border border-slate-200 open:border-teal-300 rounded-xl overflow-hidden shadow-xs transition-colors"
        >
          <summary className="list-none cursor-pointer w-full text-left px-5 sm:px-6 py-4 flex items-center justify-between gap-4 font-bold text-slate-900 hover:text-[#173d40] transition-colors">
            <span className="text-sm sm:text-base">{item.q}</span>
            <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0 transition-transform duration-200 group-open:rotate-180 group-open:text-[#173d40]" />
          </summary>
          <div className="px-5 sm:px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
            {item.answerText}
          </div>
        </details>
      ))}
    </div>
  );
};
