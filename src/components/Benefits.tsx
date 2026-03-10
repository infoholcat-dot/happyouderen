import type { Dictionary } from '@/translations'

interface Props {
  dict: Dictionary
}

export default function Benefits({ dict }: Props) {
  return (
    <section id="benefits" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 rounded-full px-4 py-2 text-sm font-semibold mb-6">
            {dict.benefits.badge}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-stone-900">
            {dict.benefits.title}
          </h2>
        </div>

        {/* Benefits grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {dict.benefits.items.map((item, index) => (
            <div
              key={index}
              className="flex gap-4 p-6 rounded-2xl hover:bg-orange-50 transition-colors group cursor-default"
            >
              <div className="text-4xl flex-shrink-0 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-stone-900 mb-1">{item.title}</h3>
                <p className="text-stone-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA strip */}
        <div className="mt-16 bg-gradient-to-r from-orange-500 to-amber-500 rounded-3xl p-8 md:p-12 text-center text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Klaar om uw bewoners te verrassen?
          </h3>
          <p className="text-orange-100 mb-8 text-lg">
            Plan vandaag nog een vrijblijvend gesprek.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-white text-orange-600 hover:bg-orange-50 font-semibold px-8 py-4 rounded-full text-lg transition-all hover:shadow-lg"
          >
            <span>✉️</span>
            Neem contact op
          </a>
        </div>
      </div>
    </section>
  )
}
