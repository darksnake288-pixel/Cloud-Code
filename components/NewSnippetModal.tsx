"use client";

import { useState, type FormEvent } from "react";
import { X } from "@phosphor-icons/react";
import type { SnippetItem } from "@/lib/items-store";

interface NewSnippetModalProps {
  open: boolean;
  onClose: () => void;
  onCreated?: (item: SnippetItem) => void;
}

const LANGUAGES = [
  "typescript",
  "tsx",
  "javascript",
  "jsx",
  "python",
  "css",
  "html",
  "json",
  "bash",
  "sql",
  "text",
] as const;

export function NewSnippetModal({
  open,
  onClose,
  onCreated,
}: NewSnippetModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [language, setLanguage] = useState("");
  const [tag, setTag] = useState("");
  const [code, setCode] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setLanguage("");
    setTag("");
    setCode("");
    setError(null);
  };

  const handleClose = () => {
    if (submitting) return;
    resetForm();
    onClose();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!title.trim() || !code.trim()) {
      setError("Title and Code are required.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim() || undefined,
          language: language || "text",
          tag: tag.trim() || "utils",
          code: code.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Failed to save snippet.");
        return;
      }

      onCreated?.(data as SnippetItem);
      resetForm();
      onClose();
    } catch {
      setError("Network error while saving snippet.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-snippet-title"
    >
      <div className="w-full max-w-[640px] overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-black/10 px-6 py-5">
          <div>
            <h2
              id="new-snippet-title"
              className="font-[Geist] text-2xl font-bold text-[#09090B]"
            >
              New snippet
            </h2>
            <p className="mt-1 text-sm text-[#71717A]">
              Save reusable code to your vault.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-black/10 text-[#71717A] transition-colors hover:bg-black/5 hover:text-[#09090B]"
          >
            <X size={16} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 px-6 py-5">
            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="snippet-title"
                className="mb-1.5 block text-sm font-medium text-[#09090B]"
              >
                Title
              </label>
              <input
                id="snippet-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. useDebounce"
                required
                className="h-10 w-full rounded-lg border border-black/15 px-3 text-sm text-[#09090B] placeholder:text-[#A1A1AA] focus:border-[#6C47FF] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="snippet-description"
                className="mb-1.5 block text-sm font-medium text-[#09090B]"
              >
                Description
              </label>
              <input
                id="snippet-description"
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What does this snippet do?"
                className="h-10 w-full rounded-lg border border-black/15 px-3 text-sm text-[#09090B] placeholder:text-[#A1A1AA] focus:border-[#6C47FF] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="snippet-language"
                  className="mb-1.5 block text-sm font-medium text-[#09090B]"
                >
                  Language
                </label>
                <select
                  id="snippet-language"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="h-10 w-full rounded-lg border border-black/15 bg-white px-3 text-sm text-[#09090B] focus:border-[#6C47FF] focus:outline-none"
                >
                  <option value="">Select a language</option>
                  {LANGUAGES.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="snippet-tags"
                  className="mb-1.5 block text-sm font-medium text-[#09090B]"
                >
                  Tags
                </label>
                <input
                  id="snippet-tags"
                  type="text"
                  value={tag}
                  onChange={(e) => setTag(e.target.value)}
                  placeholder="e.g. hooks, utils"
                  className="h-10 w-full rounded-lg border border-black/15 px-3 text-sm text-[#09090B] placeholder:text-[#A1A1AA] focus:border-[#6C47FF] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="snippet-code"
                className="mb-1.5 block text-sm font-medium text-[#09090B]"
              >
                Code
              </label>
              <textarea
                id="snippet-code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Paste your code here..."
                required
                rows={7}
                className="w-full resize-none rounded-lg border border-black/15 p-3 font-mono text-sm text-[#09090B] placeholder:text-[#A1A1AA] focus:border-[#6C47FF] focus:outline-none"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 border-t border-black/10 px-6 py-4">
            <button
              type="button"
              onClick={handleClose}
              disabled={submitting}
              className="h-10 rounded-lg border border-black/15 bg-white px-4 text-sm font-medium text-[#09090B] transition-colors hover:bg-black/5 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="h-10 rounded-lg bg-[#6C47FF] px-4 text-sm font-medium text-white transition-colors hover:bg-[#5B35F5] disabled:opacity-50"
            >
              {submitting ? "Saving..." : "Save snippet"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
