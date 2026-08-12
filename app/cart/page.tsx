"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useShop } from "@/lib/context/ShopContext";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { Button } from "@/components/ui/Button";
import { Delete01Icon, ArrowRight01Icon, SecurityCheckIcon } from "@/components/ui/Icons";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";

export default function CartPage() {
  const { cart, removeFromCart, updateCartQuantity, clearCart, cartTotal } = useShop();
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);

  const shippingFee = cartTotal >= 5000 || cartTotal === 0 ? 0 : 250;
  const grandTotal = cartTotal + shippingFee;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-medium text-[#171B18]">Shopping Cart</h1>
          <p className="text-sm text-[#667069]">Review selected items before manual bank transfer.</p>
        </div>

        {cart.length > 0 && (
          <Button onClick={clearCart} variant="ghost" size="sm" className="text-xs text-[#C94B4B]">
            Clear Cart
          </Button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl p-6 space-y-3">
          <p className="text-[#667069] text-base">Your shopping cart is currently empty.</p>
          <Link href="/products">
            <Button size="sm">Explore Products</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items List */}
          <div className="lg:col-span-2 divide-y divide-[#E2E4DE] bg-white rounded-xl p-4 sm:p-6">
            {cart.map((item) => {
              const itemPrice = item.variant ? item.variant.price : item.product.price;

              return (
                <div
                  key={`${item.product.id}-${item.variant?.id || "def"}`}
                  className="flex items-center gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-[#F5F6F2] shrink-0">
                    <Image
                      src={item.variant?.image || item.product.images[0]}
                      alt={item.product.title}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <span className="text-xs text-[#929A94] font-medium">{item.product.brand}</span>
                    <h3 className="font-normal text-sm text-[#171B18] truncate">{item.product.title}</h3>
                    {item.variant && (
                      <span className="text-xs text-[#2E6049] font-medium block">
                        Option: {item.variant.title}
                      </span>
                    )}
                    <span className="text-sm font-medium text-[#171B18] mt-1 block">
                      Rs. {itemPrice.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <QuantitySelector
                      quantity={item.quantity}
                      onChange={(q) => updateCartQuantity(item.product.id, q, item.variant?.id)}
                    />
                    <button
                      onClick={() => removeFromCart(item.product.id, item.variant?.id)}
                      className="p-2 rounded-lg text-[#929A94] hover:text-[#C94B4B] hover:bg-[#EBECE7] transition-colors"
                      aria-label="Remove item"
                    >
                      <Delete01Icon size={18} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className="p-6 rounded-xl bg-white space-y-4 h-fit">
            <h2 className="font-normal text-lg text-[#171B18]">Order Summary</h2>

            <div className="space-y-2.5 text-xs sm:text-sm">
              <div className="flex justify-between text-[#667069]">
                <span>Subtotal</span>
                <span>Rs. {cartTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[#667069]">
                <span>Pakistan Shipping</span>
                <span>{shippingFee === 0 ? <strong className="text-[#337A55]">FREE</strong> : `Rs. ${shippingFee}`}</span>
              </div>
              <div className="pt-3 border-t border-[#E2E4DE] flex justify-between font-medium text-base text-[#171B18]">
                <span>Total Amount</span>
                <span>Rs. {grandTotal.toLocaleString()}</span>
              </div>
            </div>

            <Button onClick={() => setIsCheckoutModalOpen(true)} className="w-full py-3.5 font-normal text-sm rounded-lg">
              Proceed to Manual Checkout <ArrowRight01Icon size={16} className="ml-1" />
            </Button>

            <div className="p-3 rounded-lg bg-[#E8F0EB] text-[11px] text-[#2E6049] space-y-1">
              <div className="flex items-center gap-1.5 font-normal">
                <SecurityCheckIcon size={14} />
                <span>Manual Bank Transfer Process</span>
              </div>
              <p className="text-[#667069]">Transfer total to designated HBL/Meezan account & upload receipt in Account page.</p>
            </div>
          </div>
        </div>
      )}

      {/* Manual Checkout Flow Modal Preview */}
      <Modal
        isOpen={isCheckoutModalOpen}
        onClose={() => setIsCheckoutModalOpen(false)}
        title="Place Order (Manual Bank Transfer)"
      >
        <div className="space-y-4 text-xs">
          <div className="p-3 rounded-lg bg-[#E8F0EB] text-[#2E6049]">
            <strong className="block mb-1 font-normal">Bank Account Details (HBL / Meezan)</strong>
            <p>Title: Basra.pk Electronics</p>
            <p>Account #: 0123-45678901-03</p>
            <p>IBAN: PK36HABB0001234567890103</p>
          </div>

          <div className="space-y-3">
            <Input label="Full Name" placeholder="e.g. Sameer Ahmad" />
            <Input label="Phone Number (WhatsApp)" placeholder="0300 1234567" />
            <Input label="Shipping Address" placeholder="Street, Sector, City, Postal Code" />
          </div>

          <div className="pt-3 border-t border-[#E2E4DE] flex justify-between items-center">
            <span className="font-medium text-sm text-[#171B18]">Total: Rs. {grandTotal.toLocaleString()}</span>
            <Button
              onClick={() => {
                setIsCheckoutModalOpen(false);
                clearCart();
                alert("Order placed successfully! Please upload payment screenshot in Account page.");
              }}
              size="sm"
            >
              Confirm Order
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
