import type { Dictionary } from '@/translations'

interface Props {
  dict: Dictionary
}

export default function PricingSection({ dict }: Props) {
  const { pricing } = dict

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 rounded-full px-4 py-2 text-sm font-semibold mb-6">
            {pricing.badge}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-4">
            {pricing.title}
          </h2>
          <p className="text-xl text-stone-600">{pricing.description}</p>
        </div>

        {/* Packages */}
        <div className="flex flex-col gap-6">
          {pricing.packages.map((pkg: {
            name: string
            duration: string
            price: string
            priceNote: string
            includes: string[]
            highlighted: boolean
          }, i: number) => (
            <div
              key={i}
              className={`rounded-3xl p-8 md:p-10 border-2 transition-all ${
                pkg.highlighted
                  ? 'border-orange-400 bg-orange-50 shadow-xl'
                  : 'border-stone-100 bg-stone-50'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-stone-900 mb-1">{pkg.name}</h3>
                  <p className="text-stone-500">⏱ {pkg.duration}</p>
                </div>
                <div className="text-right">
                  <p className="text-4xl font-bold text-orange-500">{pkg.price}</p>
                  <p className="text-stone-400 text-sm">{pkg.priceNote}</p>
                </div>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {pkg.includes.map((item: string, j: number) => (
                  <li key={j} className="flex items-start gap-3">
                    <span className="mt-1 w-5 h-5 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span className="text-stone-700 text-sm">{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-full transition-all ${
                  pkg.highlighted
                    ? 'bg-orange-500 hover:bg-orange-600 text-white hover:shadow-lg'
                    : 'bg-white border-2 border-orange-200 text-orange-600 hover:border-orange-400'
                }`}
              >
                {pricing.ctaText}
              </a>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-stone-400 text-sm mt-8">
          * {pricing.note}
        </p>
      </div>
    </section>
  )
}
