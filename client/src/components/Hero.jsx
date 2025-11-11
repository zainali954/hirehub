export default function Hero() {
  return (
    <section className="relative overflow-hidden" data-reveal>
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-50 via-white to-fuchsia-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800" />
      <div className="container mx-auto px-4 py-20 grid gap-10 md:grid-cols-2 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900 dark:text-gray-100">
            Build your dream team. Land your dream job.
          </h1>
          <p className="mt-4 text-gray-600 dark:text-gray-400 text-lg">
            HireHub connects job seekers and companies with intelligent matching,
            streamlined hiring flows, and delightful experiences.
          </p>
          <div className="mt-6 flex flex-wrap gap-3" data-reveal-child>
            <a href="#seekers" className="px-5 py-3 rounded text-white bg-gradient-to-r from-indigo-600 to-fuchsia-600">For job seekers</a>
            <a href="#companies" className="px-5 py-3 rounded border">For companies</a>
          </div>
          <p className="mt-3 text-sm text-gray-500">No credit card required. Get started in minutes.</p>
        </div>
        <div>
          <div className="relative" data-reveal-child>
            <div className="absolute -inset-6 bg-gradient-to-br from-indigo-200/40 to-fuchsia-200/40 rounded-2xl blur-2xl" />
            <div className="relative bg-white border rounded-2xl shadow-xl p-6">
              <div className="h-56 rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500" />
              <div className="mt-4 grid grid-cols-3 gap-3 text-xs text-gray-600">
                <div className="p-3 rounded border">Smart Matching</div>
                <div className="p-3 rounded border">1-Click Apply</div>
                <div className="p-3 rounded border">ATS Integrations</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


