export default function ItemsLoading() {
  return (
    <main
      role="status"
      aria-busy="true"
      aria-label="Loading snippets"
      className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8 animate-pulse"
    >
      <span className="sr-only">Loading snippets...</span>

      {/* Header, search, and tag filter bar skeleton */}
      <section className="mb-8 space-y-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <div className="h-8 w-44 rounded-md bg-white/20" />
            <div className="h-4 w-72 max-w-full rounded-md bg-white/15" />
          </div>
          <div className="h-10 w-32 rounded-lg bg-white/20" />
        </div>

        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="h-10 w-full md:max-w-md rounded-lg bg-white/15" />
          <div className="flex flex-wrap items-center gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="h-8 w-16 rounded-full bg-white/15"
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3-column snippet card grid skeleton */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <article
            key={i}
            className="flex flex-col justify-between rounded-xl border border-white/20 bg-white/10 p-5 space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="h-5 w-40 rounded bg-white/20" />
                <div className="flex items-center gap-1.5 shrink-0">
                  <div className="h-5 w-14 rounded-full bg-white/20" />
                  <div className="h-5 w-16 rounded-full bg-white/15" />
                </div>
              </div>

              <div className="space-y-2">
                <div className="h-3.5 w-full rounded bg-white/15" />
                <div className="h-3.5 w-4/5 rounded bg-white/15" />
              </div>
            </div>

            <div className="h-24 w-full rounded-lg border border-white/10 bg-black/20" />
          </article>
        ))}
      </section>
    </main>
  );
}
