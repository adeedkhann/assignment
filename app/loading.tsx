export default function Loading() {
  const coursePlaceholders = Array.from({ length: 3 });

  return (
    <div className="min-h-screen w-full bg-neutral-950 p-4 md:p-8">
      
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="h-10 w-full max-w-md animate-pulse rounded-xl bg-neutral-900 border border-white/5" />
        <div className="flex items-center gap-6 self-end sm:self-auto">
          <div className="h-5 w-5 animate-pulse rounded-full bg-neutral-900" />
          <div className="h-4 w-32 animate-pulse rounded-lg bg-neutral-900" />
        </div>
      </header>

      <main className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

        <section className="col-span-1 md:col-span-2 h-[320px] animate-pulse rounded-3xl bg-neutral-900 border border-white/5 p-8 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="h-8 w-64 rounded-xl bg-neutral-850/60" />
            <div className="h-4 w-96 rounded-lg bg-neutral-850/40" />
          </div>
          <div className="flex justify-between items-end">
            <div className="flex gap-6">
              <div className="h-12 w-16 rounded-xl bg-neutral-850/40" />
              <div className="h-12 w-16 rounded-xl bg-neutral-850/40" />
            </div>
            <div className="h-12 w-40 rounded-xl bg-neutral-850/50" />
          </div>
        </section>

        <section className="col-span-1 h-[320px] animate-pulse rounded-3xl bg-neutral-900 border border-white/5 p-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4">
              <div className="h-4 w-24 rounded bg-neutral-850/60" />
              <div className="h-3 w-16 rounded bg-neutral-850/40" />
            </div>
            <div className="h-28 w-full rounded-2xl bg-neutral-950/40 border border-white/5" />
          </div>
          <div className="space-y-3">
            <div className="h-3 w-full rounded bg-neutral-850/40" />
            <div className="h-3 w-full rounded bg-neutral-850/40" />
          </div>
        </section>

        {coursePlaceholders.map((_, i) => (
          <article 
            key={i} 
            className="h-[220px] animate-pulse rounded-3xl bg-neutral-900/60 border border-white/5 p-6 flex flex-col justify-between"
          >
            <div>
              <div className="h-10 w-10 rounded-xl bg-neutral-850/60 mb-4" />
              <div className="h-5 w-48 rounded-lg bg-neutral-850/50 mb-2" />
              <div className="h-3 w-32 rounded bg-neutral-850/30" />
            </div>
            <div className="space-y-2">
              <div className="h-2.5 w-full rounded bg-neutral-850/30" />
              <div className="h-1.5 w-full rounded bg-neutral-950" />
            </div>
          </article>
        ))}

        <section className="h-[220px] animate-pulse rounded-3xl bg-neutral-900/40 border border-white/5 p-6 space-y-4">
          <div className="h-4 w-28 rounded bg-neutral-850/60" />
          <div className="h-12 w-full rounded-xl bg-neutral-850/30" />
          <div className="h-12 w-full rounded-xl bg-neutral-850/30" />
        </section>

        <section className="h-[220px] animate-pulse rounded-3xl bg-neutral-900/40 border border-white/5 p-6 flex flex-col justify-between">
          <div className="h-4 w-20 rounded bg-neutral-850/60" />
          <div className="flex items-end justify-between h-28 gap-2 pt-4">
            {Array.from({ length: 7 }).map((_, idx) => (
              <div 
                key={idx} 
                className="w-full bg-neutral-850/40 rounded-t"
                style={{ height: `${[30, 55, 45, 70, 50, 80, 95][idx]}%` }}
              />
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}