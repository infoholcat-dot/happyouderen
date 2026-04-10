import { nl } from './nl'
import { en } from './en'

export type Dictionary = typeof nl & typeof en
export type Lang = 'nl' | 'en'

const dictionaries = { nl, en } as Record<string, Dictionary>

export function getDictionary(lang: string): Dictionary {
  return dictionaries[lang] ?? dictionaries.nl
}
