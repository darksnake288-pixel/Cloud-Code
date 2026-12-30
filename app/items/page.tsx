"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { X } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { SnippetCard } from "@/components/ui/SnippetCard";
import { NewSnippetModal } from "@/components/NewSnippetModal";
import ItemsLoading from "./loading";
import type { SnippetItem } from "@/lib/items-store";

const TAGS = ["All", "hooks", "utils", "ui", "api"] as const;

export default function Items() {
  const [items, setItems] = useState<SnippetItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string>("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const isSearching = searchQuery.trim().length > 0;
  const toggleModel = () => setIsModalOpen((prev) => !prev);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetch("/api/items")
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data?.items)) {
            setItems(data.items);
          }
        })
        .catch((err) => console.error("Failed to fetch snippets:", err))
        .finally(() => setLoading(false));
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesTag =
        selectedTag === "All" ||
        item.tag?.toLowerCase() === selectedTag.toLowerCase();

      if (!matchesTag) return false;
      if (!query) return true;

      if (loading) {
    return <ItemsLoading />;
  }

  return (
        item.title.toLowerCase().includes(query) ||
        item.description?.toLowerCase().includes(query) ||
        item.tag?.toLowerCase().includes(query) ||
        item.language?.toLowerCase().includes(query) ||
        item.code.toLowerCase().includes(query)
      );
    });
  }, [items, searchQuery, selectedTag]);

  if (loading) {
    return <ItemsLoading />;
  }

  return (
    <section className="mx-auto mt-[52px] flex w-full max-w-[1200px] flex-col items-center px-4 sm:px-6 lg:px-8">
      <div className="flex w-full flex-col">
        <h1 className="font-[Geist] text-[56px] font-semibold leading-16">
          All snippets
        </h1>
        <p className="text-[15px] text-[#212126]">
          Search and filter the snippets in your vault.
        </p>
      </div>

      {/* Search Bar & Tag Filters */}
      <div className="mt-8 flex w-full flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex h-[50px] w-full max-w-[567px] flex-row items-center gap-3 rounded-3xl border border-white bg-white/80 px-4 shadow-md shadow-chart-2">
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

        <div className="flex flex-wrap items-center gap-4">
          <ul className="flex flex-row items-center gap-6">
            {TAGS.map((tag) => (
              <li key={tag}>
                <button
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  className={`text-sm font-medium transition-colors cursor-pointer ${
                    selectedTag === tag
                      ? "text-[#6C47FF]"
                      : "text-black hover:text-[#6C47FF]"
                  }`}
                >
                  {tag}
                </button>
              </li>
            ))}
          </ul>
          <Button className="cursor-pointer w-[131px] h-[36px] text-white" onClick={toggleModel}>
            + New snippet
            </Button>
        </div>
      </div>

      {/* Filtered Snippets Grid */}
      {filteredItems.length > 0 ? (
        <div className="mt-10 grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <SnippetCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="mt-16 text-center text-sm text-[#71717A]">
          No snippets match your search or selected tag.
        </div>
      )}

      <NewSnippetModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreated={(newItem) => setItems((prev) => [newItem, ...prev])}
      />
    </section>
  );
}
