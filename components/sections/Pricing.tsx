const plans = [
  {
    name: 'Минимум',
    price: '25–35 тыс.',
    bullets: ['Лендинг', 'Услуги и цены', 'Контакты', '152-ФЗ базово'],
  },
  {
    name: 'Рекомендуемый',
    price: '40–55 тыс.',
    bullets: ['Главная + страницы', 'Мастера и отзывы', 'Портфолио', 'Базовое SEO'],
  },
  {
    name: 'Расширенный',
    price: '60–80 тыс.',
    bullets: ['Аналитика', 'Больше страниц', 'Поддержка', 'Интеграции по согласованию'],
  },
]

export function Pricing() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20" id="pricing">
      <div className="max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">Пакеты</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Прозрачные варианты под разный бюджет</h2>
      </div>
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {plans.map((plan, idx) => (
          <article key={plan.name} className={`rounded-[1.75rem] border p-6 shadow-sm ${idx === 1 ? 'border-slate-950 bg-slate-950 text-white' : 'border-slate-200 bg-white'}`}>
            <p className={`text-sm font-medium uppercase tracking-[0.22em] ${idx === 1 ? 'text-slate-400' : 'text-slate-500'}`}>{plan.name}</p>
            <p className={`mt-4 text-3xl font-semibold ${idx === 1 ? 'text-white' : 'text-slate-950'}`}>{plan.price}</p>
            <ul className="mt-6 space-y-3 text-sm leading-6">
              {plan.bullets.map((bullet) => (
                <li key={bullet} className={idx === 1 ? 'text-slate-300' : 'text-slate-600'}>
                  • {bullet}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
