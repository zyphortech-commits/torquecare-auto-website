"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
}

export default function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div
          key={index}
          className={cn(
            "border rounded-xl overflow-hidden transition-all duration-300",
            openIndex === index
              ? "border-accent bg-accent/[0.02]"
              : "border-gray-100 bg-white",
          )}
        >
          <button
            className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
          >
            <span
              className={cn(
                "font-bold text-lg",
                openIndex === index ? "text-accent" : "text-primary",
              )}
            >
              {item.question}
            </span>
            <div
              className={cn(
                "p-1 rounded-full border transition-colors",
                openIndex === index
                  ? "bg-accent border-accent text-white"
                  : "border-gray-200 text-gray-400",
              )}
            >
              {openIndex === index ? <Minus size={16} /> : <Plus size={16} />}
            </div>
          </button>

          <div
            className={cn(
              "grid transition-all duration-300 ease-in-out",
              openIndex === index
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0",
            )}
          >
            <div className="overflow-hidden">
              <div className="p-6 pt-0 text-muted leading-relaxed">
                {item.answer}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
