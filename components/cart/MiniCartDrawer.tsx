"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Drawer } from "@/components/ui/Drawer";
import { useShop } from "@/lib/context/ShopContext";
import { Button } from "@/components/ui/Button";
import { Delete01Icon, ArrowRight01Icon, ShoppingBag01Icon, Add01Icon, Remove01Icon } from "@/components/ui/Icons";

export const MiniCartDrawer: React.FC = () => {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateCartQuantity, cartTotal } = useShop();

  const handleClose = () => setIsCartOpen(false);

  return (
    <Drawer isOpen={isCartOpen} onClose={handleClose} title="Your Shopping Cart" position="right">
      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-80 text-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-[#F6F6F6] border border-[#EAEAEA] flex items-center justify-center text-[#999999]">
            <ShoppingBag01Icon size={28} />
          </div>
          <h4 className="font-normal text-[#181818] text-base">Your cart is empty</h4>
          <p className="text-xs text-[#666666] max-w-xs">
            Looks like you haven't added any electronics to your cart yet.
          </p>
          <Button onClick={handleClose} size="sm" className="mt-2 bg-[#FF5533] hover:bg-[#E64422] text-white rounded-xl font-medium">
            Start Shopping
          </Button>
        </div>
      ) : (
        <div className="flex flex-col h-full justify-between space-y-4">
          <div className="flex-1 overflow-y-auto divide-y divide-[#EAEAEA] pr-1">
            {cart.map((item) => {
              const itemPrice = item.variant ? item.variant.price : item.product.price;

              return (
                <div
                  key={`${item.product.id}-${item.variant?.id || "def"}`}
                  className="flex items-center gap-3 py-3.5 first:pt-0 last:pb-0"
                >
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-[#F6F6F6] shrink-0 border border-[#EAEAEA]">
                    <Image
                      src={item.variant?.image || item.product.images[0]}
                      alt={item.product.title}
                      fill
                      className="object-contain p-1"
                      unoptimized
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h5 className="font-normal text-sm text-[#181818] line-clamp-1">
                      {item.product.title}
                    </h5>
                    {item.variant && (
                      <span className="text-xs text-[#FF5533] font-medium block">
                        Option: {item.variant.title}
                      </span>
                    )}
                    <span className="font-medium text-sm text-[#181818] mt-0.5 block">
                      Rs. {itemPrice.toLocaleString()}
                    </span>

                    <div className="mt-2 flex items-center justify-between">
                      {/* Sunshine Yellow Pill Stepper */}
                      <div className="flex items-center gap-1.5 bg-[#FFE352] p-1 rounded-full border border-[#FFDC3A]">
                        <button
                          onClick={() => updateCartQuantity(item.product.id, Math.max(1, item.quantity - 1), item.variant?.id)}
                          className="w-6 h-6 rounded-full bg-[#FFFFFF] text-[#181818] flex items-center justify-center hover:bg-[#FF5533] hover:text-[#FFFFFF] transition-colors"
                        >
                          <Remove01Icon size={12} />
                        </button>
                        <span className="w-5 text-center text-xs font-medium text-[#FF5533]">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity + 1, item.variant?.id)}
                          className="w-6 h-6 rounded-full bg-[#FFFFFF] text-[#181818] flex items-center justify-center hover:bg-[#FF5533] hover:text-[#FFFFFF] transition-colors"
                        >
                          <Add01Icon size={12} />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.product.id, item.variant?.id)}
                        className="p-1 rounded text-[#999999] hover:text-[#FF5533] transition-colors"
                        aria-label="Remove item"
                      >
                        <Delete01Icon size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#EAEAEA] space-y-3 bg-white">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#666666] font-medium">Subtotal</span>
              <span className="font-medium text-base text-[#181818]">
                Rs. {cartTotal.toLocaleString()}
              </span>
            </div>

            <p className="text-[11px] text-[#999999]">
              Shipping calculated at checkout. Free shipping over Rs. 5,000.
            </p>

            <div className="grid grid-cols-2 gap-2">
              <Link href="/cart" onClick={handleClose}>
                <Button variant="outline" className="w-full text-xs font-medium py-2.5 rounded-xl border-[#EAEAEA] text-[#181818] hover:bg-[#F6F6F6]">
                  View Cart
                </Button>
              </Link>
              <Link href="/cart" onClick={handleClose}>
                <Button className="w-full text-xs font-medium py-2.5 rounded-xl bg-[#FF5533] hover:bg-[#E64422] text-white">
                  Checkout <ArrowRight01Icon size={14} className="ml-1" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </Drawer>
  );
};
