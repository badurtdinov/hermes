export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-20">
      <div className="grid gap-8 rounded-[2rem] border border-slate-200 bg-slate-50 p-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">Контакт</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Готовы обсудить сайт для вашего салона?</h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
            Этот блок показывает правильную логику: минимум полей, понятное согласие, политика и удобный CTA. Именно так сайт должен собирать заявки.
          </p>
          <div className="mt-8 space-y-3 text-sm text-slate-600">
            <p>• Политика обработки персональных данных</p>
            <p>• Согласие на обработку персональных данных</p>
            <p>• Ненавязчивое уведомление о cookies и аналитике</p>
          </div>
        </div>

        <form className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="grid gap-4">
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Ваше имя
              <input className="rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-950" placeholder="Анна" />
            </label>
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Телефон или Telegram
              <input className="rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-950" placeholder="+7 ..." />
            </label>
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Что нужно
              <textarea className="min-h-28 rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-950" placeholder="Нужен сайт для салона красоты..." />
            </label>
            <label className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
              <input type="checkbox" className="mt-1 h-4 w-4 rounded border-slate-300" />
              <span>
                Я согласен(а) на обработку персональных данных и ознакомлен(а) с политикой конфиденциальности.
              </span>
            </label>
            <button type="button" className="rounded-full bg-slate-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-800">
              Отправить заявку
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
