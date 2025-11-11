export default function Testimonials() {
  const quotes = [
    {
      q: 'We hired 3 stellar engineers in 30 days — the signal is unmatched.',
      a: 'CTO, Acme Corp',
    },
    {
      q: 'The matching is spooky good. Best job hunt experience I’ve had.',
      a: 'Senior Developer',
    },
    {
      q: 'Our time-to-offer dropped by 45%. The team loves the workflow.',
      a: 'Head of Talent, Globex',
    },
  ]

  return (
    <section className="py-16" data-reveal>
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Loved by candidates and teams</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-3">Real results from real users.</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3" data-reveal>
          {quotes.map((t, idx) => (
            <figure key={idx} className="rounded-2xl border border-gray-200 dark:border-gray-800 p-6 bg-white dark:bg-gray-900" data-reveal-child>
              <div className="h-10 w-10 rounded bg-gradient-to-br from-indigo-500 to-fuchsia-500 mb-4" />
              <blockquote className="text-gray-800 dark:text-gray-200">“{t.q}”</blockquote>
              <figcaption className="mt-3 text-sm text-gray-500 dark:text-gray-400">{t.a}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}


