export default function ItemDetailLoading() {
  return (
    <main
      role="status"
      aria-busy="true"
      aria-label="Loading snippet details"
      className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8 animate-pulse"
    >
      <span className="sr-only">Loading snippet details...</span>

      {/* Breadcrumb */}
      <div className="mb-6 h-4 w-48 rounded bg-white/15" />

      {/* Header & actions */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <div className="h-8 w-64 rounded-md bg-white/20" />
          <div className="flex items-center gap-2">
            <div className="h-5 w-16 rounded-full bg-white/20" />
            <div className="h-5 w-20 rounded-full bg-white/15" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-9 w-20 rounded-lg bg-white/20" />
          <div className="h-9 w-20 rounded-lg bg-white/15" />
          <div className="h-9 w-20 rounded-lg bg-white/15" />
        </div>
      </div>

      {/* Description */}
      <div className="mb-6 space-y-2">
        <div className="h-4 w-full max-w-2xl rounded bg-white/15" />
        <div className="h-4 w-3/4 max-w-xl rounded bg-white/15" />
      </div>

      {/* Code block */}
      <div className="h-64 w-full rounded-xl border border-white/20 bg-white/10" />
    </main>
  );
}
