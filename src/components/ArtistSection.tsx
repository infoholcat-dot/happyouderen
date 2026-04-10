import type { Dictionary } from '@/translations'

interface Props {
  dict: Dictionary
}

export default function ArtistSection({ dict }: Props) {
  const { artist } = dict

  return (
    <section id="artist" className="py-24 bg-amber-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Photo */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              {/* Photo placeholder — vervang door <img> wanneer je een foto hebt */}
              <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-gradient-to-br from-orange-100 to-amber-200 flex flex-col items-center justify-center shadow-lg">
                <span className="text-8xl mb-4">🎤</span>
                <p className="text-stone-400 text-sm font-medium">
                  {/* ✏️ Vervang dit blok door: <img src="/artist.jpg" alt={artist.photoAlt} className="w-full h-full object-cover" /> */}
                  Foto komt binnenkort
                </p>
              </div>
              {/* Decorative badge */}
              <div className="absolute -bottom-4 -right-4 bg-orange-500 text-white rounded-2xl px-5 py-3 shadow-lg">
                <p className="text-sm font-semibold">Live muziek</p>
                <p className="text-xs text-orange-100">Regio Wageningen</p>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 rounded-full px-4 py-2 text-sm font-semibold mb-6">
              {artist.badge}
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-3">
              {artist.title}
            </h2>
            <p className="text-2xl font-semibold text-orange-500 mb-6">
              {artist.name}
            </p>
            <p className="text-lg text-stone-600 leading-relaxed mb-8">
              {artist.bio}
            </p>

            {/* Highlights */}
            <ul className="space-y-3">
              {artist.highlights.map((item: string, i: number) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1 w-5 h-5 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="text-stone-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
