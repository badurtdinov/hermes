const steps = [
  'Заявка или звонок',
  'Выбор услуги и мастера',
  'Подтверждение записи',
  'Посещение салона',
]

export function Process() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">Как это работает</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Простой путь от сайта к записи</h2>
      </div>
      <div className="mt-10 grid gap-4 lg:grid-cols-4">
        {steps.map((step, idx) => (
          <div key={step} className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-400">0{idx + 1}</p>
            <p className="mt-3 text-base font-medium text-slate-950">{step}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
