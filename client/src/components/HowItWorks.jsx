export default function HowItWorks() {
  const steps = [
    { n: 1, t: 'Create a profile', d: 'Showcase your skills, experience, and preferences.' },
    { n: 2, t: 'Get matched', d: 'We surface roles and candidates that fit perfectly.' },
    { n: 3, t: 'Interview faster', d: 'Coordinate schedules and feedback in one place.' },
    { n: 4, t: 'Make the hire', d: 'Offer management and onboarding workflows built-in.' },
  ]
  return (
    <section id="how" className="py-16 bg-gradient-to-b from-white to-indigo-50/40 dark:from-gray-900 dark:to-gray-900/60" data-reveal>
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">How HireHub works</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-3">From profile to offer — a seamless experience for everyone.</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-4" data-reveal>
          {steps.map(s => (
            <div key={s.n} className="rounded-2xl border border-gray-200 dark:border-gray-800 p-6 bg-white dark:bg-gray-900" data-reveal-child>
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white grid place-items-center font-semibold mb-3">{s.n}</div>
              <h3 className="font-semibold mb-1 text-gray-900 dark:text-gray-100">{s.t}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


