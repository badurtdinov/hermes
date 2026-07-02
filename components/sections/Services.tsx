const services = [
  {
    title: 'Услуги и прайс',
    desc: 'Показываем услуги, цены и что входит в каждую процедуру без лишней воды.',
  },
  {
    title: 'Запись онлайн',
    desc: 'Кнопки и форма ведут пользователя к действию: записаться, написать, позвонить.',
  },
  {
    title: 'Фото работ и мастеров',
    desc: 'Визуально усиливаем доверие через портфолио, команду и результаты.',
  },
]

export function Services() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20" id="services">
      <div className="max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">Что получит салон</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Сайт, который помогает продавать услуги</h2>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {services.map((service) => (
          <article key={service.title} className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
            <h3 className="text-xl font-semibold text-slate-950">{service.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{service.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
