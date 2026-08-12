"use client";

import React, { useEffect } from "react";
import { Cancel01Icon } from "@/components/ui/Icons";
import { clsx } from "clsx";

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  position?: "left" | "right" | "bottom";
  children: React.ReactNode;
}

export const Drawer: React.FC<DrawerProps> = ({
  isOpen,
  onClose,
  title,
  position = "right",
  children,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="fixed inset-0 bg-[#181818]/50 backdrop-blur-xs transition-opacity duration-200"
        onClick={onClose}
      />
      <div
        className={clsx(
          "fixed z-10 transition-transform duration-300 ease-in-out",
          position === "bottom"
            ? "inset-x-0 bottom-0 max-h-[85vh] rounded-t-3xl"
            : position === "left"
            ? "inset-y-0 left-0 max-w-full"
            : "inset-y-0 right-0 max-w-full"
        )}
      >
        <div
          className={clsx(
            "bg-white border-[#EAEAEA] shadow-2xl flex flex-col",
            position === "bottom"
              ? "w-full max-h-[85vh] rounded-t-3xl border-t"
              : "w-screen max-w-md h-full border-l"
          )}
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#EAEAEA]">
            {title && <h3 className="font-medium text-lg text-[#181818]">{title}</h3>}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#999999] hover:text-[#181818] hover:bg-[#F6F6F6] transition-colors"
            >
              <Cancel01Icon size={18} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-6">{children}</div>
        </div>
      </div>
    </div>
  );
};
