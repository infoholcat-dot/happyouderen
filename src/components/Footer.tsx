import Link from 'next/link'
import type { Dictionary, Lang } from '@/translations'

interface Props {
  dict: Dictionary
  lang: Lang
}

export default function Footer({ dict, lang }: Props) {
  const otherLang = lang === 'nl' ? 'en' : 'nl'

  return (
    <footer className="bg-stone-900 text-stone-300 py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🎵</span>
              <span className="text-xl font-bold text-white">HappyOuderen</span>
            </div>
            <p className="text-stone-400 leading-relaxed mb-3">{dict.footer.tagline}</p>
            <p className="text-stone-500 text-sm flex items-center gap-1">
              <span>📍</span> {dict.footer.region}
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold mb-5">Links</h3>
            <nav className="space-y-3">
              <a href="#service" className="block hover:text-orange-400 transition-colors">
                {dict.footer.links.service}
              </a>
              <a href="#how-it-works" className="block hover:text-orange-400 transition-colors">
                {dict.footer.links.howItWorks}
              </a>
              <a href="#contact" className="block hover:text-orange-400 transition-colors">
                {dict.footer.links.contact}
              </a>
            </nav>
          </div>

          {/* Language & Contact */}
          <div>
            <h3 className="text-white font-semibold mb-5">Taal / Language</h3>
            <div className="flex gap-3 mb-8">
              <Link
                href="/nl"
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  lang === 'nl'
                    ? 'bg-orange-500 text-white'
                    : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
                }`}
              >
                🇳🇱 Nederlands
              </Link>
              <Link
                href="/en"
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  lang === 'en'
                    ? 'bg-orange-500 text-white'
                    : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
                }`}
              >
                🇬🇧 English
              </Link>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-3">Contact</h3>
              <a
                href="mailto:info@happyouderen.nl"
                className="text-stone-400 hover:text-orange-400 transition-colors"
              >
                info@happyouderen.nl
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-stone-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-stone-500 text-sm">{dict.footer.copyright}</p>
          <p className="text-stone-600 text-xs">
            Gemaakt met ❤️ voor woonzorgcentra in Wageningen
          </p>
        </div>
      </div>
    </footer>
  )
}
