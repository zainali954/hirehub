export default function Features() {
  const features = [
    {
      title: 'Intelligent matching',
      desc: 'AI-powered recommendations connect the right candidates with the right roles.',
    },
    {
      title: 'Streamlined applications',
      desc: '1-click apply, profile parsing, and instant status updates.',
    },
    {
      title: 'Collaborative hiring',
      desc: 'Shareable feedback, scorecards, and team workflows built-in.',
    },
    {
      title: 'Rich company profiles',
      desc: 'Showcase culture, benefits, and tech stack to attract top talent.',
    },
    {
      title: 'Powerful search',
      desc: 'Filter by skills, compensation, location, and more.',
    },
    {
      title: 'Secure & reliable',
      desc: 'Enterprise-grade security, audit logs, and 99.9% uptime.',
    },
  ]

  return (
    <section id="features" className="py-16" data-reveal>
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Everything you need to hire and get hired</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-3">Purpose-built tools for candidates and teams to move faster together.</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3" data-reveal>
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl border border-gray-200 dark:border-gray-800 p-6 bg-white dark:bg-gray-900 hover:shadow-lg transition" data-reveal-child>
              <div className="h-10 w-10 rounded bg-gradient-to-br from-indigo-500 to-fuchsia-500 mb-4" />
              <h3 className="font-semibold mb-1 text-gray-900 dark:text-gray-100">{f.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


