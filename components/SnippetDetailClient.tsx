"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Copy, PencilSimple, Trash } from "@phosphor-icons/react";
import type { SnippetItem } from "@/lib/items-store";

interface SnippetDetailClientProps {
  initialItem: SnippetItem;
}

export function SnippetDetailClient({ initialItem }: SnippetDetailClientProps) {
  const router = useRouter();
  const [item, setItem] = useState<SnippetItem>(initialItem);
  const [copied, setCopied] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(initialItem.title);
  const [description, setDescription] = useState(initialItem.description ?? "");
  const [language, setLanguage] = useState(initialItem.language ?? "text");
  const [tag, setTag] = useState(initialItem.tag ?? "utils");
  const [code, setCode] = useState(initialItem.code);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(item.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Failed to copy code to clipboard.");
    }
  };

  const handleSave = async () => {
    setError(null);
    if (!title.trim() || !code.trim()) {
      setError("Title and Code are required.");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/items", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: item.id,
          title: title.trim(),
          description: description.trim(),
          language: language.trim() || "text",
          tag: tag.trim() || "utils",
          code: code.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Failed to update snippet.");
        return;
      }
      setItem(data as SnippetItem);
      setIsEditing(false);
      router.refresh();
    } catch {
      setError("Network error while updating snippet.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setError(null);
    setDeleting(true);
    try {
      const res = await fetch(`/api/items?id=${encodeURIComponent(item.id)}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setError(data?.error || "Failed to delete snippet.");
        setDeleting(false);
        return;
      }
      router.push("/items");
      router.refresh();
    } catch {
      setError("Network error while deleting snippet.");
      setDeleting(false);
    }
  };

  return (
    <main className="mx-auto w-full max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-[#71717A]">
        <Link href="/items" className="hover:text-[#09090B] transition-colors">
          All snippets
        </Link>
        <span>/</span>
        <span className="truncate font-medium text-[#09090B]">{item.title}</span>
      </nav>

      {error && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Header & Actions */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-3">
          <h1 className="font-[Geist] text-3xl font-bold text-[#09090B] sm:text-4xl">
            {item.title}
          </h1>
          <div className="flex flex-wrap items-center gap-2">
            {item.language && (
              <span className="rounded-full bg-[#6C47FF]/10 px-3 py-1 text-xs font-medium text-[#6C47FF]">
                {item.language}
              </span>
            )}
            {item.tag && (
              <span className="rounded-full bg-black/5 px-3 py-1 text-xs font-medium text-[#27272A]">
                {item.tag}
              </span>
            )}
            <span className="text-xs text-[#71717A]">
              {new Date(item.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-black/15 bg-white px-3.5 text-sm font-medium text-[#09090B] transition-colors hover:bg-black/5"
          >
            {copied ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
            {copied ? "Copied" : "Copy"}
          </button>

          <button
            type="button"
            onClick={() => setIsEditing((prev) => !prev)}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-black/15 bg-white px-3.5 text-sm font-medium text-[#09090B] transition-colors hover:bg-black/5"
          >
            <PencilSimple size={16} />
            {isEditing ? "Cancel" : "Edit"}
          </button>

          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 text-sm font-medium text-red-700 transition-colors hover:bg-red-100 disabled:opacity-50"
          >
            <Trash size={16} />
            {deleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>

      {/* Edit Form or Details */}
      {isEditing ? (
        <div className="space-y-4 rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#09090B]">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="h-10 w-full rounded-lg border border-black/15 px-3 text-sm focus:border-[#6C47FF] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#09090B]">Description</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="h-10 w-full rounded-lg border border-black/15 px-3 text-sm focus:border-[#6C47FF] focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#09090B]">Language</label>
              <input
                type="text"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="h-10 w-full rounded-lg border border-black/15 px-3 text-sm focus:border-[#6C47FF] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#09090B]">Tag</label>
              <input
                type="text"
                value={tag}
                onChange={(e) => setTag(e.target.value)}
                className="h-10 w-full rounded-lg border border-black/15 px-3 text-sm focus:border-[#6C47FF] focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#09090B]">Code</label>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              rows={10}
              className="w-full rounded-lg border border-black/15 p-3 font-mono text-sm focus:border-[#6C47FF] focus:outline-none"
            />
          </div>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="h-10 rounded-lg border border-black/15 px-4 text-sm font-medium text-[#09090B] hover:bg-black/5"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="h-10 rounded-lg bg-[#6C47FF] px-4 text-sm font-medium text-white hover:bg-[#5B35F5] disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save changes"}
            </button>
          </div>
        </div>
      ) : (
        <>
          {item.description && (
            <p className="mb-6 max-w-3xl text-base text-[#27272A]">
              {item.description}
            </p>
          )}
          <div className="overflow-x-auto rounded-2xl border border-black/10 bg-[#09090B] p-6 text-white shadow-sm">
            <pre className="font-mono text-sm leading-relaxed">
              <code>{item.code}</code>
            </pre>
          </div>
        </>
      )}
    </main>
  );
}
