"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Copy, ArrowRight, Code } from "@phosphor-icons/react";
import type { SnippetItem } from "@/lib/items-store";

interface SnippetCardProps {
  item: SnippetItem;
}

function formatLanguageLabel(language: string): string {
  const map: Record<string, string> = {
    typescript: "TypeScript",
    javascript: "JavaScript",
    tsx: "TSX",
    jsx: "JSX",
    css: "CSS",
    html: "HTML",
    python: "Python",
    json: "JSON",
    bash: "Bash",
  };
  return map[language.toLowerCase()] ?? language;
}

function formatDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function getPreviewFilename(title: string, language: string): string {
  const extMap: Record<string, string> = {
    typescript: "ts",
    javascript: "js",
    tsx: "tsx",
    jsx: "jsx",
    css: "css",
    html: "html",
    python: "py",
    json: "json",
    bash: "sh",
  };
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const ext = extMap[language.toLowerCase()] ?? language.toLowerCase();
  return `${slug || "snippet"}.${ext}`;
}

export function SnippetCard({ item }: SnippetCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(item.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in non-secure contexts
    }
  };

  const previewLines = item.code.split("\n").slice(0, 4).join("\n");

  return (
    <article className="flex flex-col justify-between rounded-[20px] border border-black/5 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition-shadow hover:shadow-[0_12px_30px_rgba(15,23,42,0.09)]">
      <div>
        {/* Top Row: Badges + Copy Button */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-[#EEF0FF] px-2.5 py-1 text-[12px] font-medium text-[#6D5DF6]">
              {formatLanguageLabel(item.language)}
            </span>
            {item.tag && (
              <span className="rounded-md bg-[#F4F4F5] px-2.5 py-1 text-[12px] font-medium text-[#52525B]">
                {item.tag}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleCopy}
            aria-label={copied ? "Copied to clipboard" : "Copy snippet code"}
            title={copied ? "Copied!" : "Copy code"}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/10 bg-white text-[#52525B] transition-colors hover:bg-[#F4F4F5] hover:text-[#09090B]"
          >
            {copied ? (
              <Check size={16} weight="bold" className="text-emerald-600" />
            ) : (
              <Copy size={16} />
            )}
          </button>
        </div>

        {/* Title & Description */}
        <h3 className="mt-4 text-[18px] font-bold leading-snug text-[#09090B]">
          {item.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-[14px] leading-relaxed text-[#71717A]">
          {item.description}
        </p>

        {/* Code Preview Box */}
        <div className="mt-4 overflow-hidden rounded-xl bg-[#F4F4F5]/80 p-3.5">
          <div className="mb-2 flex items-center gap-1.5 text-[12px] text-[#71717A]">
            <Code size={14} className="shrink-0 text-[#6D5DF6]" />
            <span className="truncate font-mono">
              {getPreviewFilename(item.title, item.language)}
            </span>
          </div>
          <pre className="overflow-hidden font-mono text-[12px] leading-relaxed text-[#27272A]">
            <code className="block truncate whitespace-pre">{previewLines}</code>
          </pre>
        </div>
      </div>

      {/* Footer Row */}
      <div className="mt-4 flex items-center justify-between pt-1 text-[13px]">
        <span className="text-[#71717A]">{formatDate(item.createdAt)}</span>
        <Link
          href={`/items/${item.id}`}
          className="inline-flex items-center gap-1 font-medium text-[#6D5DF6] transition-colors hover:text-[#5848E5]"
        >
          <span>View snippet</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </article>
  );
}
