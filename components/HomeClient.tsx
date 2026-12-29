"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, X } from "@phosphor-icons/react";
import type { SnippetItem } from "@/lib/items-store";
import { StatsRow } from "@/components/ui/Card";
import { SnippetCard } from "@/components/ui/SnippetCard";

interface HomeClientProps {
  items: SnippetItem[];
  tagsCount: number;
}

export function HomeClient({ items, tagsCount }: HomeClientProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const sortedItems = useMemo(() => {
    return [...items].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [items]);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return sortedItems.slice(0, 3);
    }
    return sortedItems.filter((item) => {
      return (
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.tag.toLowerCase().includes(query) ||
        item.language.toLowerCase().includes(query) ||
        item.code.toLowerCase().includes(query)
      );
    });
  }, [searchQuery, sortedItems]);

  const isSearching = searchQuery.trim().length > 0;

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="flex flex-col items-start justify-between gap-10 py-12 sm:py-20 lg:flex-row lg:items-center lg:py-[120px]">
        {/* Left: Text & Search Bar */}
        <div className="w-full lg:w-auto">
          <h1 className="max-w-[584px] font-[Geist] text-4xl font-bold leading-tight sm:text-5xl lg:text-[64px] lg:leading-18">
            DevSnippets Vault
          </h1>
          <p className="mt-2 max-w-[388px] font-[Geist] text-[16px] leading-6 text-[#212126]">
            Save the code you reach for. Find it when you need it.
          </p>

          {/* Search Bar */}
          <div className="mt-8 flex h-[50px] w-full max-w-[567px] flex-row items-center gap-3 rounded-3xl border border-white bg-white/80 px-4 shadow-md shadow-chart-2 sm:mt-10">
            <Image
              src="/icons/search.png"
              width={20}
              height={20}
              alt="search"
              className="h-[20px] w-[20px] shrink-0"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search snippets by title, tag, or language..."
              aria-label="Search snippets"
              className="h-[46px] w-full rounded-3xl bg-transparent text-left text-[15px] text-[#09090B] placeholder:text-chart-4 focus:outline-none"
            />
            {isSearching && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#71717A] transition-colors hover:bg-black/5 hover:text-[#09090B]"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Right: Stats */}
        <div className="w-full lg:w-auto">
          <StatsRow snippetsCount={items.length} tagsCount={tagsCount} />
        </div>
      </section>

      {/* Recently Added / Search Results Section */}
      <section className="pb-16 sm:pb-24">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-[Geist] text-2xl font-bold tracking-tight text-[#09090B] sm:text-[32px]">
            {isSearching
              ? `Search results (${filteredItems.length})`
              : "Recently added"}
          </h2>

          <Link
            href="/items"
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#6D5DF6] transition-colors hover:text-[#5848E5]"
          >
            <span>View all snippets</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        {filteredItems.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <SnippetCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-[20px] border border-black/5 bg-white p-10 text-center shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
            <p className="text-[16px] font-medium text-[#09090B]">
              No snippets found for &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-1 text-[14px] text-[#71717A]">
              Try searching by another keyword, tag, or programming language.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
