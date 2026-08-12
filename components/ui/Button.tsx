import React from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "dark" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", isLoading = false, children, disabled, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-all focus:outline-none focus:ring-2 focus:ring-[#FF5533]/30 disabled:opacity-50 disabled:cursor-not-allowed select-none rounded-xl";

    const variants = {
      primary: "bg-[#FF5533] text-white hover:opacity-95 active:scale-[0.98] shadow-xs",
      secondary: "bg-[#FFE352] text-[#FF5533] hover:opacity-95 active:scale-[0.98] border border-[#FFDC3A]",
      dark: "bg-[#181818] text-white hover:bg-[#333333] active:bg-[#000000]",
      outline: "border border-[#EAEAEA] bg-white text-[#181818] hover:bg-[#F6F6F6]",
      ghost: "bg-transparent text-[#181818] hover:bg-[#F6F6F6]",
      danger: "bg-[#E5484D] text-white hover:opacity-90",
    };

    const sizes = {
      sm: "px-3.5 py-2 text-xs gap-1.5",
      md: "px-4 py-2.5 text-sm gap-2",
      lg: "px-6 py-3.5 text-base gap-2.5",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={twMerge(clsx(baseStyles, variants[variant], sizes[size], className))}
        {...props}
      >
        {isLoading ? (
          <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
        ) : null}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
