export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 space-y-6 animate-pulse">
      <div className="h-6 w-48 rounded bg-slate-200" />
      <div className="h-44 rounded-3xl bg-slate-200" />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="h-52 rounded-2xl bg-slate-200" />
        ))}
      </div>
    </div>
  );
}
