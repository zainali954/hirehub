export default function Logos() {
  const brands = ['Acme', 'Globex', 'Umbrella', 'Stark', 'Wayne', 'Initech']
  return (
    <section className="py-8" data-reveal>
      <div className="container mx-auto px-4">
        <p className="text-center text-gray-500 dark:text-gray-400 text-sm mb-6">Trusted by innovative teams</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 items-center opacity-80" data-reveal>
          {brands.map((b) => (
            <div key={b} className="text-center text-gray-500 dark:text-gray-400" data-reveal-child>{b}</div>
          ))}
        </div>
      </div>
    </section>
  )
}


