export default function ForCompanies() {
  const perks = [
    'High-signal candidates only',
    'Collaborative scorecards',
    'Automated interview scheduling',
    'ATS & calendar integrations',
  ]
  return (
    <section id="companies" className="py-16 bg-gradient-to-b from-fuchsia-50/40 to-white dark:from-gray-900/40 dark:to-gray-900" data-reveal>
      <div className="container mx-auto px-4 grid gap-10 md:grid-cols-2 items-center">
        <div>
          <div className="h-72 rounded-2xl bg-gradient-to-br from-fuchsia-500 to-indigo-500" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">For companies</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-3">Source, evaluate, and hire faster with a modern, collaborative platform your team will love.</p>
          <ul className="mt-6 grid gap-2 text-sm text-gray-700" data-reveal>
            {perks.map(p => (
              <li key={p} className="flex items-start gap-2" data-reveal-child>
                <span className="mt-0.5 h-5 w-5 rounded-full bg-gradient-to-br from-fuchsia-500 to-indigo-500 text-white grid place-items-center text-[10px]">✓</span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <a href="#" className="px-5 py-3 rounded border">Post a job</a>
          </div>
        </div>
      </div>
    </section>
  )
}


