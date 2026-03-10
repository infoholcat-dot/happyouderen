import type { Dictionary } from '@/translations'

interface Props {
  dict: Dictionary
}

export default function HowItWorks({ dict }: Props) {
  return (
    <section id="how-it-works" className="py-24 bg-orange-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 rounded-full px-4 py-2 text-sm font-semibold mb-6">
            {dict.howItWorks.badge}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-stone-900">
            {dict.howItWorks.title}
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {dict.howItWorks.steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Arrow between steps (desktop) */}
              {index < dict.howItWorks.steps.length - 1 && (
                <div className="hidden md:flex absolute -right-3 top-8 z-10 text-orange-300 text-2xl">
                  →
                </div>
              )}

              <div className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-lg transition-shadow h-full">
                {/* Number */}
                <div className="w-16 h-16 bg-orange-500 text-white rounded-2xl flex items-center justify-center text-2xl font-bold mb-6">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold text-stone-900 mb-3">{step.title}</h3>
                <p className="text-stone-600 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
