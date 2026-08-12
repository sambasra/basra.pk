"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Search01Icon,
  Cancel01Icon,
  ZapIcon,
  ArrowRight01Icon,
} from "@/components/ui/Icons";
import { MOCK_PRODUCTS } from "@/data/mockProducts";

const POPULAR_SEARCH_TOPICS = [
  { id: "1", label: "smart watch for men", tag: "Hot" },
  { id: "2", label: "samsung 45w charger", tag: "Popular" },
  { id: "3", label: "airpods case", tag: "New" },
  { id: "4", label: "wireless earbuds" },
  { id: "5", label: "fast charging cable" },
  { id: "6", label: "power bank 20000mah" },
  { id: "7", label: "bluetooth speaker" },
  { id: "8", label: "iphone type c cable" },
  { id: "9", label: "gaming mouse" },
  { id: "10", label: "smartwatch straps" },
  { id: "11", label: "mobile stand" },
  { id: "12", label: "anker 65w gan" },
];

export const HeaderSearchOverlay: React.FC = () => {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const suggestions = React.useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase().trim();
    const productMatches = MOCK_PRODUCTS.filter((p) =>
      p.title.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    ).map((p) => ({
      type: "product" as const,
      id: p.id,
      text: p.title,
      subtext: `${p.brand} • Rs. ${p.price.toLocaleString()}`,
      slug: p.slug,
      image: p.images[0],
    }));

    const topicMatches = POPULAR_SEARCH_TOPICS.filter((t) =>
      t.label.toLowerCase().includes(q)
    ).map((t) => ({
      type: "topic" as const,
      id: t.id,
      text: t.label,
      subtext: "Popular Topic",
    }));

    return [...productMatches.slice(0, 5), ...topicMatches.slice(0, 3)];
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
    } else if (e.key === "Escape") {
      setIsOpen(false);
      inputRef.current?.blur();
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
        const item = suggestions[selectedIndex];
        if (item.type === "product" && item.slug) {
          router.push(`/products/${item.slug}`);
        } else {
          router.push(`/search?q=${encodeURIComponent(item.text)}`);
        }
      } else if (query.trim()) {
        router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      }
      setIsOpen(false);
    }
  };

  const handleSelectQuery = (text: string) => {
    setQuery(text);
    setIsOpen(false);
    router.push(`/search?q=${encodeURIComponent(text.trim())}`);
  };

  const renderHighlightedText = (text: string, highlight: string) => {
    if (!highlight.trim()) return <span>{text}</span>;
    const parts = text.split(new RegExp(`(${highlight.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi"));
    return (
      <span>
        {parts.map((part, i) =>
          part.toLowerCase() === highlight.toLowerCase() ? (
            <span key={i} className="font-medium text-[#FF5533]">{part}</span>
          ) : (
            <span key={i} className="text-[#666666] font-normal">{part}</span>
          )
        )}
      </span>
    );
  };

  const getTagBadgeStyle = (tag: string) => {
    if (tag === "Hot") return "bg-[#181818] text-white";
    if (tag === "Popular") return "bg-[#FF5533] text-white";
    if (tag === "New") return "bg-[#FFE352] text-[#FF5533] border border-[#FFDC3A]";
    return "bg-[#F6F6F6] text-[#181818]";
  };

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/20 z-30 transition-opacity duration-200 pointer-events-none" />
      )}

      <div ref={containerRef} className="relative w-full z-40">
        <div className="relative flex items-center w-full">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onFocus={() => {
              setIsOpen(true);
              setSelectedIndex(-1);
            }}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
              setSelectedIndex(-1);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search products, brands and categories..."
            className="w-full h-[44px] pl-5 pr-20 rounded-xl bg-[#F6F6F6] border border-[#EAEAEA] focus:border-[#FF5533] focus:bg-white text-base text-[#181818] placeholder-[#999999] outline-none transition-all duration-150 font-normal"
          />

          <div className="absolute right-1 flex items-center gap-1">
            {query.trim() !== "" && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedIndex(-1);
                  inputRef.current?.focus();
                }}
                className="w-7 h-7 rounded-lg bg-[#EFEFEF] hover:bg-[#DCDCDC] text-[#666666] flex items-center justify-center transition-colors"
                aria-label="Clear search text"
              >
                <Cancel01Icon size={14} />
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                if (query.trim()) {
                  handleSelectQuery(query);
                } else {
                  setIsOpen(true);
                }
              }}
              className="w-9 h-9 rounded-lg bg-[#FF5533] hover:opacity-95 text-white flex items-center justify-center transition-colors shadow-xs"
              aria-label="Submit search"
            >
              <Search01Icon size={16} />
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 z-[70] bg-white rounded-2xl shadow-2xl border border-[#EAEAEA] p-5 max-h-[70vh] overflow-y-auto no-scrollbar">
            <div className="w-3.5 h-3.5 bg-white border-t border-l border-[#EAEAEA] rotate-45 absolute -top-2 left-1/2 -translate-x-1/2 z-10" />

            {query.trim() !== "" ? (
              <div className="space-y-1">
                {suggestions.length === 0 ? (
                  <div className="py-8 text-center space-y-2">
                    <p className="text-base font-medium text-[#181818]">No exact matches for "{query}"</p>
                    <p className="text-base text-[#999999] font-normal">Press enter to view all search results.</p>
                  </div>
                ) : (
                  suggestions.map((item, idx) => {
                    const isSelected = selectedIndex === idx;
                    return (
                      <div
                        key={`${item.type}-${item.id}`}
                        onClick={() => {
                          if (item.type === "product" && item.slug) {
                            router.push(`/products/${item.slug}`);
                            setIsOpen(false);
                          } else {
                            handleSelectQuery(item.text);
                          }
                        }}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`flex items-center gap-3.5 px-3.5 py-3 rounded-xl cursor-pointer transition-colors ${
                          isSelected ? "bg-[#FF5533] text-white" : "hover:bg-[#F6F6F6]"
                        }`}
                      >
                        {item.type === "product" && item.image ? (
                          <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-[#F6F6F6] shrink-0 border border-[#EAEAEA]">
                            <Image src={item.image} alt={item.text} fill className="object-cover" unoptimized />
                          </div>
                        ) : (
                          <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${isSelected ? "bg-white/20 text-white" : "bg-[#F6F6F6] text-[#666666]"}`}>
                            <Search01Icon size={18} />
                          </div>
                        )}

                        <div className="flex-1 min-w-0">
                          <div className={`text-base font-normal leading-snug truncate ${isSelected ? "text-white" : ""}`}>
                            {isSelected ? item.text : renderHighlightedText(item.text, query)}
                          </div>
                          {item.subtext && (
                            <span className={`text-[15px] block font-normal ${isSelected ? "text-white/80" : "text-[#999999]"}`}>{item.subtext}</span>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}

                <div
                  onClick={() => handleSelectQuery(query)}
                  className="mt-2 pt-3 border-t border-[#EAEAEA] flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-[#FF5533] hover:text-white text-base font-medium text-[#FF5533] cursor-pointer transition-colors"
                >
                  <span>Search for "{query}"</span>
                  <ArrowRight01Icon size={18} />
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <ZapIcon size={20} className="text-[#FF5533]" />
                  <h3 className="text-xl font-medium text-[#181818] tracking-tight">
                    Popular right now
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {POPULAR_SEARCH_TOPICS.map((topic) => (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => handleSelectQuery(topic.label)}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F6F6F6] hover:bg-[#FFFFFF] hover:border-[#FF5533] text-sm font-normal text-[#181818] transition-all border border-[#EAEAEA]"
                    >
                      <Search01Icon size={15} className="text-[#999999]" />
                      <span>{topic.label}</span>
                      {topic.tag && (
                        <span className={`ml-1 px-2 py-0.5 rounded-lg text-xs font-medium ${getTagBadgeStyle(topic.tag)}`}>
                          {topic.tag}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};
