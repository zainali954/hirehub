export default function ForSeekers() {
  const perks = [
    'Personalized role matches',
    'Salary transparency',
    'One profile, multiple applications',
    'Direct chat with recruiters',
  ]
  return (
    <section id="seekers" className="py-16" data-reveal>
      <div className="container mx-auto px-4 grid gap-10 md:grid-cols-2 items-center">
        <div className="order-2 md:order-1">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">For job seekers</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-3">Stand out with a rich profile, get matched to roles you’ll love, and apply with one click.</p>
          <ul className="mt-6 grid gap-2 text-sm text-gray-700" data-reveal>
            {perks.map(p => (
              <li key={p} className="flex items-start gap-2" data-reveal-child>
                <span className="mt-0.5 h-5 w-5 rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white grid place-items-center text-[10px]">✓</span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <a href="#" className="px-5 py-3 rounded text-white bg-gradient-to-r from-indigo-600 to-fuchsia-600">Create your profile</a>
          </div>
        </div>
        <div className="order-1 md:order-2">
          <div className="h-72 rounded-2xl bg-gradient-to-br from-indigo-500 to-fuchsia-500" />
        </div>
      </div>
    </section>
  )
}


