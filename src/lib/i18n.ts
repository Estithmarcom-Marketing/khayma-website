import en from './locales/en/translations.json'
import ar from './locales/ar/translations.json'

const translations = {
  en,
  ar,
} as const

export type Locale = keyof typeof translations
export type TranslationKey = keyof (typeof translations)['en']

export function getTranslations(locale: Locale) {
  return translations[locale] || translations.en
}

export function t(locale: Locale, key: TranslationKey): string {
  return getTranslations(locale)[key] || key
}
