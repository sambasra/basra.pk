"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MOCK_CATEGORIES } from "@/data/mockProducts";
import { ArrowRight01Icon } from "@/components/ui/Icons";

export default function CategoriesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-medium text-[#181818]">Categories</h1>
        <p className="text-base text-[#666666] font-normal">Browse electronics by specialized equipment type.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {MOCK_CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            href={`/categories/${cat.slug}`}
            className="group flex items-center gap-4 p-4 rounded-2xl bg-white border border-[#EAEAEA] hover:border-[#FF5533] hover:bg-[#F6F6F6] transition-all shadow-xs"
          >
            <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-[#F6F6F6] shrink-0 border border-[#EAEAEA]">
              <Image src={cat.image || ""} alt={cat.name} fill className="object-cover" unoptimized />
            </div>
            <div className="flex-1">
              <h3 className="font-normal text-base text-[#181818] group-hover:text-[#FF5533] transition-colors">
                {cat.name}
              </h3>
              <p className="text-sm text-[#999999] font-normal">{cat.itemCount} Products</p>
            </div>
            <ArrowRight01Icon size={18} className="text-[#999999] group-hover:text-[#FF5533] transition-colors" />
          </Link>
        ))}
      </div>
    </div>
  );
}
