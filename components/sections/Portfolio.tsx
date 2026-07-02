const shots = [
  'Работа 1 — натуральный маникюр',
  'Работа 2 — мужская стрижка',
  'Работа 3 — окрашивание и уход',
  'Работа 4 — укладка перед событием',
]

export function Portfolio() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">Портфолио</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Работы и примеры, которые усиливают решение записаться</h2>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {shots.map((shot, idx) => (
          <div key={shot} className={`rounded-[1.75rem] border border-slate-200 p-6 shadow-sm ${idx % 2 === 0 ? 'bg-slate-50' : 'bg-white'}`}>
            <div className="h-52 rounded-[1.25rem] bg-[linear-gradient(135deg,#e2e8f0,#f8fafc)]" />
            <p className="mt-4 text-sm font-medium uppercase tracking-[0.16em] text-slate-500">{shot}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
