const masters = [
  {
    name: 'Анна',
    role: 'Топ-мастер маникюра',
    bio: 'Аккуратный сервис, чистые работы и быстрая запись на ближайшее время.',
  },
  {
    name: 'Ирина',
    role: 'Стилист-колорист',
    bio: 'Окрашивание, уход и консультация по образу — с акцентом на результат.',
  },
  {
    name: 'Дмитрий',
    role: 'Барбер',
    bio: 'Чёткие стрижки, борода и мужской стиль без лишнего шума.',
  },
]

export function Masters() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">Команда</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Показываем мастеров, чтобы повышать доверие</h2>
      </div>
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {masters.map((master, idx) => (
          <article key={master.name} className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm">
            <div className={`h-52 ${idx === 0 ? 'bg-pink-100' : idx === 1 ? 'bg-violet-100' : 'bg-slate-200'}`} />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-slate-950">{master.name}</h3>
              <p className="mt-1 text-sm font-medium text-slate-500">{master.role}</p>
              <p className="mt-4 text-sm leading-7 text-slate-600">{master.bio}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
