"use client";

import React from "react";
import { Add01Icon, Remove01Icon } from "@/components/ui/Icons";

export interface QuantitySelectorProps {
  quantity: number;
  min?: number;
  max?: number;
  onChange: (qty: number) => void;
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  min = 1,
  max = 99,
  onChange,
}) => {
  const handleDecrement = () => {
    if (quantity > min) onChange(quantity - 1);
  };

  const handleIncrement = () => {
    if (quantity < max) onChange(quantity + 1);
  };

  return (
    <div className="inline-flex items-center rounded-xl bg-[#F6F6F6] p-1 border border-[#EAEAEA]">
      <button
        type="button"
        onClick={handleDecrement}
        disabled={quantity <= min}
        className="w-7 h-7 flex items-center justify-center rounded-lg bg-[#FFFFFF] border border-[#EAEAEA] text-[#181818] hover:bg-[#FF5533] hover:text-[#FFFFFF] disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-[#181818] transition-colors"
        aria-label="Decrease quantity"
      >
        <Remove01Icon size={14} />
      </button>
      <span className="w-8 text-center text-xs font-medium text-[#181818]">
        {quantity}
      </span>
      <button
        type="button"
        onClick={handleIncrement}
        disabled={quantity >= max}
        className="w-7 h-7 flex items-center justify-center rounded-lg bg-[#FFFFFF] border border-[#EAEAEA] text-[#181818] hover:bg-[#FF5533] hover:text-[#FFFFFF] disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-[#181818] transition-colors"
        aria-label="Increase quantity"
      >
        <Add01Icon size={14} />
      </button>
    </div>
  );
};
