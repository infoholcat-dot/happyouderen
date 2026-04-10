'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import type { Dictionary, Lang } from '@/translations'

interface Props {
  dict: Dictionary
  lang: Lang
}

export default function Header({ dict, lang }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const otherLang = lang === 'nl' ? 'en' : 'nl'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '#service', label: dict.nav.service },
    { href: '#how-it-works', label: dict.nav.howItWorks },
    { href: '#artist', label: dict.nav.artist },
    { href: '#pricing', label: dict.nav.pricing },
    { href: '#contact', label: dict.nav.contact },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-white shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href={`/${lang}`} className="flex items-center gap-2 group">
            <span className="text-2xl">🎵</span>
            <span className="text-xl font-bold text-orange-600 group-hover:text-orange-700 transition-colors">
              HappyOuderen
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-stone-700 hover:text-orange-600 font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Language switcher + CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href={`/${otherLang}`}
              className="text-sm font-semibold text-stone-500 hover:text-orange-600 transition-colors border border-stone-200 hover:border-orange-300 rounded-full px-3 py-1.5"
            >
              {otherLang.toUpperCase()}
            </Link>
            <a
              href="#contact"
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-5 py-2.5 rounded-full transition-all hover:shadow-md text-sm"
            >
              {dict.nav.contact}
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 flex flex-col justify-center gap-1.5"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <span
              className={`block w-6 h-0.5 bg-stone-800 transition-all duration-300 origin-center ${
                menuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-stone-800 transition-all duration-300 ${
                menuOpen ? 'opacity-0 scale-x-0' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-stone-800 transition-all duration-300 origin-center ${
                menuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            menuOpen ? 'max-h-96 pb-6' : 'max-h-0'
          }`}
        >
          <div className="border-t border-stone-100 pt-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block py-3 px-2 text-stone-700 hover:text-orange-600 font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 flex items-center gap-3">
              <Link
                href={`/${otherLang}`}
                className="text-sm font-semibold text-stone-500 border border-stone-200 rounded-full px-3 py-1.5"
              >
                {otherLang.toUpperCase()}
              </Link>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="bg-orange-500 text-white font-semibold px-5 py-2 rounded-full text-sm"
              >
                {dict.nav.contact}
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
