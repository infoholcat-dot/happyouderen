import { nl } from './nl'
import { en } from './en'

export type Dictionary = typeof nl
export type Lang = 'nl' | 'en'

const dictionaries = { nl, en }

export function getDictionary(lang: string): Dictionary {
  return dictionaries[lang as Lang] ?? dictionaries.nl
}
