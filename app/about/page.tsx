import {
  BookmarkSimple,
  Code,
  Copy,
  MagnifyingGlass,
  PaintBrush,
  TerminalWindow,
} from "@phosphor-icons/react/dist/ssr";

const CAPABILITIES = [
  {
    title: "Save what works",
    description: "Keep reusable snippets with a title, language, and tags.",
    Icon: BookmarkSimple,
  },
  {
    title: "Find it again",
    description: "Search your vault or narrow it down with a tag.",
    Icon: MagnifyingGlass,
  },
  {
    title: "Reuse and refine",
    description:
      "Copy a snippet, edit it as your code changes, or delete it when it's no longer useful.",
    Icon: Copy,
  },
];

const TECH_STACK = [
  {
    name: "Next.js",
    role: "Application framework",
    Icon: TerminalWindow,
  },
  {
    name: "TypeScript",
    role: "Typed application code",
    Icon: Code,
  },
  {
    name: "Tailwind CSS",
    role: "Utility-first styling",
    Icon: PaintBrush,
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-[720px] px-4 py-14 sm:px-6">
      {/* Intro */}
      <section className="space-y-3">
        <h1 className="font-[Geist] text-4xl font-bold tracking-tight text-[#09090B] sm:text-5xl">
          About the vault
        </h1>
        <p className="text-base leading-relaxed text-[#52525B]">
          DevSnippets Vault is a personal library for the bits of code you keep
          writing twice: a React hook, a utility function, or the CSS that
          finally fixed that focus ring.
        </p>
      </section>

      <hr className="my-8 border-black/10" />

      {/* What you can do */}
      <section className="space-y-5">
        <h2 className="font-[Geist] text-2xl font-bold text-[#09090B]">
          What you can do
        </h2>
        <div className="space-y-5">
          {CAPABILITIES.map(({ title, description, Icon }) => (
            <div key={title} className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#6C47FF]/10 text-[#6C47FF]">
                <Icon size={20} />
              </div>
              <div>
                <h3 className="font-[Geist] text-sm font-semibold text-[#09090B]">
                  {title}
                </h3>
                <p className="mt-0.5 text-sm text-[#71717A]">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr className="my-8 border-black/10" />

      {/* Tech stack */}
      <section className="space-y-5">
        <h2 className="font-[Geist] text-2xl font-bold text-[#09090B]">
          Tech stack
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {TECH_STACK.map(({ name, role, Icon }) => (
            <div
              key={name}
              className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center gap-2 font-[Geist] text-sm font-semibold text-[#09090B]">
                <Icon size={16} className="text-[#6C47FF]" />
                <span>{name}</span>
              </div>
              <p className="mt-1.5 text-xs text-[#71717A]">{role}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
