import type { Dictionary } from '@/translations'

interface Props {
  dict: Dictionary
}

export default function Services({ dict }: Props) {
  return (
    <section id="service" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 rounded-full px-4 py-2 text-sm font-semibold mb-6">
            {dict.services.badge}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-6">
            {dict.services.title}
          </h2>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed">
            {dict.services.description}
          </p>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {dict.services.items.map((item, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-orange-50 to-amber-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-orange-100"
            >
              <div className="text-5xl mb-5 group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-3">{item.title}</h3>
              <p className="text-stone-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        {/*
          ✏️ BEWERKBARE SECTIE
          Pas de teksten aan in: src/translations/nl.ts → services
          Voor de Engelse versie: src/translations/en.ts → services
        */}
      </div>
    </section>
  )
}
