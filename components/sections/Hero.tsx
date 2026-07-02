export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-[radial-gradient(circle_at_top_left,_rgba(15,23,42,0.08),_transparent_28%),radial-gradient(circle_at_top_right,_rgba(244,114,182,0.14),_transparent_24%),linear-gradient(to_bottom,_#ffffff,_#fafafa)]">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-28">
        <div>
          <div className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-slate-600 shadow-sm">
            Сайт для салона красоты / барбершопа / ногтевой студии
          </div>
          <h1 className="mt-6 max-w-3xl text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
            Запись, доверие и стиль — в одном лендинге.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Современный сайт для салона красоты, который помогает показать услуги, мастеров, работы и быстро вести клиента к записи.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="rounded-full bg-slate-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-800">
              Запросить сайт
            </a>
            <a href="#pricing" className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-950 transition hover:bg-slate-50">
              Смотреть пакеты
            </a>
          </div>
          <div className="mt-10 grid max-w-2xl gap-4 sm:grid-cols-3">
            {[
              ['Быстрое решение', 'Стартовая версия за 7–14 дней'],
              ['Под заявки', 'Структура под запись и сообщения'],
              ['Compliance-ready', 'Форма, согласие, политика, cookie'],
            ].map(([title, desc]) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm">
                <p className="text-sm font-medium text-slate-950">{title}</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-[0_20px_80px_rgba(15,23,42,0.08)]">
            <div className="rounded-[1.5rem] bg-slate-950 p-6 text-white">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Салон «Эстетика»</p>
              <h2 className="mt-3 text-2xl font-semibold">Красивый сайт, который продаёт запись</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Покажем услуги, мастеров, прайс, акции и доверие. Клиент быстро понимает, куда нажать и как записаться.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {['Маникюр', 'Стрижки', 'Окрашивание', 'Брови'].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white">
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-3 p-6 sm:grid-cols-2">
              {[
                ['4.9/5', 'Средняя оценка'],
                ['24/7', 'Онлайн-заявка'],
                ['152-ФЗ', 'Форма и согласие'],
                ['Mobile-first', 'Удобно с телефона'],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-2xl font-semibold text-slate-950">{value}</p>
                  <p className="mt-1 text-sm text-slate-600">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
