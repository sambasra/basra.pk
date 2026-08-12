"use client";

import React, { useState } from "react";
import { ArrowDown01Icon } from "@/components/ui/Icons";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
  defaultExpandedIds?: string[];
  className?: string;
}

export const Accordion: React.FC<AccordionProps> = ({
  items,
  allowMultiple = false,
  defaultExpandedIds = [],
  className,
}) => {
  const [expandedIds, setExpandedIds] = useState<string[]>(defaultExpandedIds);

  const toggleItem = (id: string) => {
    if (allowMultiple) {
      setExpandedIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      );
    } else {
      setExpandedIds((prev) => (prev.includes(id) ? [] : [id]));
    }
  };

  return (
    <div className={twMerge("divide-y divide-[#EAEAEA]", className)}>
      {items.map((item) => {
        const isExpanded = expandedIds.includes(item.id);
        return (
          <div key={item.id} className="py-3.5">
            <button
              type="button"
              onClick={() => toggleItem(item.id)}
              aria-expanded={isExpanded}
              className="flex items-center justify-between w-full text-left font-medium text-sm sm:text-base text-[#181818] hover:text-[#FF5533] focus:outline-none rounded py-1 transition-colors"
            >
              <span>{item.title}</span>
              <ArrowDown01Icon
                size={18}
                className={clsx(
                  "text-[#999999] transition-transform duration-200 ease-in-out transform",
                  isExpanded && "rotate-180 text-[#FF5533]"
                )}
              />
            </button>
            <div
              className={clsx(
                "overflow-hidden transition-all duration-200 ease-in-out text-sm text-[#666666]",
                isExpanded ? "max-h-96 opacity-100 pt-2 pb-1" : "max-h-0 opacity-0"
              )}
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
};
