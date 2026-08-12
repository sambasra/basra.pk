"use client";

import React, { useState } from "react";
import { Search01Icon, Cancel01Icon } from "@/components/ui/Icons";
import { clsx } from "clsx";

export interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onClear?: () => void;
  onSearch?: (value: string) => void;
  placeholder?: string;
  className?: string;
  autoFocus?: boolean;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  value: externalValue,
  onChange,
  onClear,
  onSearch,
  placeholder = "Search products...",
  className,
  autoFocus,
  ...props
}) => {
  const [internalValue, setInternalValue] = useState("");
  const isControlled = externalValue !== undefined;
  const currentValue = isControlled ? externalValue : internalValue;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) setInternalValue(e.target.value);
    if (onChange) onChange(e);
  };

  const handleClear = () => {
    if (!isControlled) setInternalValue("");
    if (onClear) onClear();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && onSearch) {
      onSearch(currentValue);
    }
  };

  return (
    <div className={clsx("relative w-full", className)}>
      <input
        type="text"
        value={currentValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        autoFocus={autoFocus}
        {...props}
        className="w-full h-[44px] pl-5 pr-20 rounded-xl bg-[#F6F6F6] border border-[#EAEAEA] focus:border-[#FF5533] focus:bg-white text-sm text-[#181818] placeholder-[#999999] outline-none transition-all duration-150 font-normal"
      />
      <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
        {currentValue && (
          <button
            type="button"
            onClick={handleClear}
            className="p-1 rounded-lg text-[#999999] hover:text-[#181818] hover:bg-[#EAEAEA] transition-colors"
            aria-label="Clear search"
          >
            <Cancel01Icon size={16} />
          </button>
        )}
        <button
          type="button"
          onClick={() => onSearch && onSearch(currentValue)}
          className="w-8 h-8 rounded-lg bg-[#FF5533] hover:opacity-95 text-white flex items-center justify-center transition-colors shadow-2xs"
          aria-label="Submit search"
        >
          <Search01Icon size={16} />
        </button>
      </div>
    </div>
  );
};
