export function SocialProof() {
  const items = [
    'Премиальный визуал без перегруза',
    'Блоки под доверие, отзывы и мастеров',
    'Готовность к 152-ФЗ и формам заявок',
  ]

  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <div className="grid gap-4 rounded-[2rem] border border-slate-200 bg-slate-50 p-6 md:grid-cols-3">
        {items.map((item) => (
          <div key={item} className="rounded-2xl bg-white px-5 py-4 text-sm font-medium text-slate-700 shadow-sm">
            {item}
          </div>
        ))}
      </div>
    </section>
  )
}
