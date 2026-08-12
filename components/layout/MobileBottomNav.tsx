"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home01Icon,
  Grid01Icon,
  FavouriteIcon,
  ShoppingBag01Icon,
  UserIcon,
} from "@/components/ui/Icons";
import { useShop } from "@/lib/context/ShopContext";
import { clsx } from "clsx";

export const MobileBottomNav: React.FC = () => {
  const pathname = usePathname();
  const { cartItemCount, wishlist } = useShop();

  if (pathname?.startsWith("/products/")) {
    return null;
  }

  const navItems = [
    { label: "Home", href: "/", icon: Home01Icon },
    { label: "Categories", href: "/categories", icon: Grid01Icon },
    { label: "Wishlist", href: "/wishlist", icon: FavouriteIcon, badge: wishlist.length },
    { label: "Cart", href: "/cart", icon: ShoppingBag01Icon, badge: cartItemCount },
    { label: "Account", href: "/account", icon: UserIcon },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#EAEAEA] pb-safe shadow-lg">
      <div className="flex items-center justify-around h-16 px-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.label}
              href={item.href}
              className={clsx(
                "flex flex-col items-center justify-center flex-1 py-1.5 gap-1 relative text-[15px] transition-colors select-none min-h-[48px]",
                isActive ? "text-[#FF5533] font-medium" : "text-[#666666] font-normal hover:text-[#181818]"
              )}
            >
              <div className="relative">
                <Icon size={20} strokeWidth={isActive ? 2 : 1.8} />
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full bg-[#FF5533] text-white text-xs font-medium flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </div>
              <span>{item.label}</span>
              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5533] absolute bottom-1" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
