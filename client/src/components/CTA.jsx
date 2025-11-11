export default function CTA() {
  return (
    <section className="py-16" data-reveal>
      <div className="container mx-auto px-4">
        <div className="relative overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-200/40 to-fuchsia-200/40 blur-2xl -z-10" />
          <div className="p-8 md:p-12 grid gap-6 md:grid-cols-2 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Ready to level up your hiring?</h3>
              <p className="text-gray-600 dark:text-gray-400 mt-2">Join thousands building better teams and careers on HireHub.</p>
            </div>
            <div className="flex gap-3 md:justify-end">
              <a href="#companies" className="px-5 py-3 rounded border">Post a job</a>
              <a href="#seekers" className="px-5 py-3 rounded text-white bg-gradient-to-r from-indigo-600 to-fuchsia-600">Create profile</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


