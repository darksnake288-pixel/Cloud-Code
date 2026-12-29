"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";

interface StatCardProps {
  label: string;
  value: number | string;
  icon: React.ReactNode;
}

function StatCard({ label, value, icon }: StatCardProps) {
  return (
    <div className="flex h-[90px] w-full sm:w-[280px] shrink-0 flex-col justify-between rounded-[24px] border border-black/5 bg-white px-5 py-3.5 shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
      <div className="flex items-center gap-2 text-[14px] font-medium text-[#27272A]">
        <span className="flex h-4 w-4 items-center justify-center text-[#6D5DF6]">
          {icon}
        </span>
        <span>{label}</span>
      </div>
      <div className="text-[34px] font-bold leading-none tracking-tight text-[#09090B]">
        {value}
      </div>
    </div>
  );
}

interface StatsRowProps {
  snippetsCount: number;
  tagsCount: number;
}

export function StatsRow({ snippetsCount, tagsCount }: StatsRowProps) {
  const router = useRouter();

  useEffect(() => {
    const handleFocus = () => router.refresh();
    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, [router]);

  return (
    <div className="flex w-full flex-col items-stretch gap-4 sm:inline-flex sm:w-auto sm:flex-row sm:items-center">
      <StatCard
        label="Snippets"
        value={snippetsCount}
        icon={
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
            <path d="m2.6 12.08 8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9" />
            <path d="m2.6 17.08 8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9" />
          </svg>
        }
      />

      <StatCard
        label="Tags"
        value={tagsCount}
        icon={
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42Z" />
            <circle cx="7.5" cy="7.5" r="1.5" fill="currentColor" />
          </svg>
        }
      />
    </div>
  );
}