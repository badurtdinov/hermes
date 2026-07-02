const faqs = [
  {
    q: 'Нужна ли политика конфиденциальности?',
    a: 'Да, если на сайте есть формы, заявки, сбор контактов или аналитика. Это часть 152-ФЗ-проверки.',
  },
  {
    q: 'Можно ли сделать сайт по референсу?',
    a: 'Да, если использовать референс как ориентир по структуре и стилю, а не копировать его 1-в-1.',
  },
  {
    q: 'Подойдет ли сайт для мобильных?',
    a: 'Да, структура сделана mobile-first и рассчитана на удобную запись с телефона.',
  },
]

export function FAQ() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">FAQ</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Ответы на частые вопросы</h2>
      </div>
      <div className="mt-10 space-y-4">
        {faqs.map((faq) => (
          <details key={faq.q} className="group rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
            <summary className="cursor-pointer list-none text-base font-medium text-slate-950">
              {faq.q}
            </summary>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">{faq.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
