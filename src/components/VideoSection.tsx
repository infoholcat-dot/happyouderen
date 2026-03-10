import type { Dictionary } from '@/translations'

// ============================================================
// 🎬 VIDEO CONFIGURATIE
// Vervang de lege string hieronder met uw YouTube video ID
//
// Voorbeeld: voor https://www.youtube.com/watch?v=dQw4w9WgXcQ
// is de ID:  dQw4w9WgXcQ
//
// Laat leeg ('') voor de tijdelijke placeholder
// ============================================================
const YOUTUBE_VIDEO_ID = ''

interface Props {
  dict: Dictionary
}

const BAR_HEIGHTS = [24, 40, 32, 48, 28, 44, 36, 30, 42, 26]

export default function VideoSection({ dict }: Props) {
  return (
    <section className="py-24 bg-stone-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-400 rounded-full px-4 py-2 text-sm font-semibold mb-6">
            {dict.video.badge}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {dict.video.title}
          </h2>
          <p className="text-xl text-stone-300 max-w-2xl mx-auto">
            {dict.video.description}
          </p>
        </div>

        {/* Video container */}
        <div className="relative rounded-3xl overflow-hidden aspect-video max-w-4xl mx-auto shadow-2xl">
          {YOUTUBE_VIDEO_ID ? (
            <iframe
              src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?rel=0&modestbranding=1`}
              title={dict.video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          ) : (
            /* Animated placeholder */
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-stone-800 via-stone-900 to-stone-800">
              {/* Animated equalizer bars */}
              <div className="flex items-end gap-1.5 mb-8">
                {BAR_HEIGHTS.map((h, i) => (
                  <div
                    key={i}
                    className="w-2 bg-orange-500 rounded-full animate-pulse"
                    style={{
                      height: `${h}px`,
                      animationDelay: `${i * 0.12}s`,
                      animationDuration: `${0.8 + i * 0.05}s`,
                    }}
                  />
                ))}
              </div>

              {/* Play button */}
              <div className="w-20 h-20 bg-orange-500/20 border-2 border-orange-500/40 rounded-full flex items-center justify-center mb-6 hover:bg-orange-500/30 transition-colors cursor-pointer">
                <svg className="w-8 h-8 text-orange-400 ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>

              <p className="text-2xl font-semibold text-white mb-2">
                {dict.video.placeholder}
              </p>
              <p className="text-stone-400 text-sm">{dict.video.placeholderSub}</p>

              {/* Decorative note */}
              <div className="absolute top-6 right-8 text-5xl opacity-10 select-none">🎵</div>
              <div className="absolute bottom-6 left-8 text-5xl opacity-10 select-none">🎶</div>
            </div>
          )}
        </div>

        {/* Tip below video */}
        <p className="text-center text-stone-500 text-sm mt-6">
          💡 Video toevoegen? Open{' '}
          <code className="text-stone-400 bg-stone-800 px-2 py-0.5 rounded">
            src/components/VideoSection.tsx
          </code>{' '}
          en vul uw YouTube video ID in bij <code className="text-stone-400">YOUTUBE_VIDEO_ID</code>
        </p>
      </div>
    </section>
  )
}
