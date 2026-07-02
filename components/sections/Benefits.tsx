const benefits = [
  'Mobile-first layout',
  'Conversion-focused sections',
  'Reusable component structure',
  'SEO-friendly foundation',
]

export function Benefits() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="text-3xl font-semibold tracking-tight">Why this stack</h2>
      <ul className="mt-8 grid gap-3 md:grid-cols-2">
        {benefits.map((benefit) => (
          <li key={benefit} className="rounded-2xl bg-slate-100 px-5 py-4 text-slate-700">
            {benefit}
          </li>
        ))}
      </ul>
    </section>
  )
}
