export default function AboutLoading() {
  return (
    <main
      role="status"
      aria-busy="true"
      aria-label="Loading about page"
      className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 animate-pulse"
    >
      <span className="sr-only">Loading about page...</span>

      {/* Title & intro */}
      <section className="mb-10 space-y-3">
        <div className="h-9 w-56 rounded-md bg-white/20" />
        <div className="h-4 w-96 max-w-full rounded bg-white/15" />
        <div className="h-4 w-80 max-w-full rounded bg-white/15" />
      </section>

      {/* Feature / tech stack cards */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="rounded-xl border border-white/20 bg-white/10 p-6 space-y-3"
          >
            <div className="h-5 w-36 rounded bg-white/20" />
            <div className="h-4 w-full rounded bg-white/15" />
            <div className="h-4 w-5/6 rounded bg-white/15" />
          </div>
        ))}
      </section>
    </main>
  );
}
