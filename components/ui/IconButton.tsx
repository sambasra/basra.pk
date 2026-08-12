import React from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "ghost" | "secondary" | "outline" | "solid";
  size?: "sm" | "md" | "lg";
  ariaLabel: string;
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, variant = "ghost", size = "md", ariaLabel, children, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF5533]/30 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
      ghost: "text-[#181818] hover:bg-[#F6F6F6] hover:text-[#FF5533]",
      secondary: "bg-[#F6F6F6] text-[#181818] hover:bg-[#EAEAEA]",
      outline: "border border-[#EAEAEA] text-[#181818] hover:bg-[#F6F6F6]",
      solid: "bg-[#FF5533] text-white hover:opacity-95 shadow-xs",
    };

    const sizes = {
      sm: "w-8 h-8 p-1.5 text-xs",
      md: "w-10 h-10 p-2 text-sm",
      lg: "w-12 h-12 p-3 text-base",
    };

    return (
      <button
        ref={ref}
        aria-label={ariaLabel}
        className={twMerge(clsx(baseStyles, variants[variant], sizes[size], className))}
        {...props}
      >
        {children}
      </button>
    );
  }
);

IconButton.displayName = "IconButton";
