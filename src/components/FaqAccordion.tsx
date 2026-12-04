"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import type { FaqItem } from "@/lib/types";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (!items || items.length === 0) return null;

  return (
    <div className="space-y-3.5">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={idx}
            className={`rounded-2xl bg-white border transition ${
              isOpen
                ? "border-[#0D5C56]/30 shadow-[0_12px_32px_-12px_rgba(13,92,86,0.12)]"
                : "border-[#D5E8E3] shadow-[0_6px_20px_-12px_rgba(13,92,86,0.08)] hover:border-[#0D5C56]/25"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
            >
              <span className="font-display font-semibold text-[#132A28] text-sm sm:text-base leading-snug">
                {item.question}
              </span>
              <span
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition ${
                  isOpen
                    ? "bg-[#0D5C56] text-white"
                    : "bg-[#E6F4F0] text-[#0D5C56] hover:bg-[#D5E8E3]"
                }`}
              >
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>
            {isOpen && (
              <div className="px-6 pb-6 pt-0 text-sm sm:text-[15px] text-[#4B6663] leading-relaxed">
                <div className="pt-3 border-t border-[#E6F4F0]">{item.answer}</div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
