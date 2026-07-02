export function Trust() {
  return (
    <section className="mx-auto grid max-w-6xl gap-4 px-6 pb-8 sm:grid-cols-3">
      {['Fast delivery', 'Clear process', 'Compliance-aware'].map((item) => (
        <div key={item} className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-700">
          {item}
        </div>
      ))}
    </section>
  )
}
