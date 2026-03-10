import type { Dictionary } from '@/translations'

interface Props {
  dict: Dictionary
}

export default function Hero({ dict }: Props) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 pt-20">
      {/* Decorative blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-orange-200 opacity-40 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-amber-200 opacity-40 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-yellow-100 opacity-30 blur-3xl" />
      </div>

      {/* Floating music notes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden>
        {['🎵', '🎶', '🎼', '🎹', '🎸'].map((note, i) => (
          <span
            key={i}
            className="absolute text-4xl opacity-10"
            style={{
              top: `${[15, 65, 30, 75, 50][i]}%`,
              left: `${[8, 85, 75, 12, 92][i]}%`,
            }}
          >
            {note}
          </span>
        ))}
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 rounded-full px-4 py-2 text-sm font-semibold mb-8 shadow-sm">
          <span>🎵</span>
          <span>{dict.hero.badge}</span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-stone-900 leading-tight mb-6">
          {dict.hero.title}
          <br />
          <span className="text-orange-500">{dict.hero.titleAccent}</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-stone-600 max-w-3xl mx-auto mb-12 leading-relaxed">
          {dict.hero.subtitle}
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-full text-lg transition-all hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>✉️</span>
            {dict.hero.cta}
          </a>
          <a
            href="#service"
            className="inline-flex items-center justify-center gap-2 bg-white hover:bg-orange-50 text-orange-600 font-semibold px-8 py-4 rounded-full text-lg transition-all border-2 border-orange-200 hover:border-orange-400 hover:shadow-md"
          >
            <span>▶</span>
            {dict.hero.ctaSecondary}
          </a>
        </div>

        {/* Social proof / stats */}
        <div className="mt-16 flex flex-col sm:flex-row gap-8 justify-center items-center">
          {[
            { value: '100%', label: 'Bewoners blij' },
            { value: '🎵', label: 'Live muziek' },
            { value: '24u', label: 'Reactietijd' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl font-bold text-orange-500">{stat.value}</div>
              <div className="text-stone-500 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-stone-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  )
}
