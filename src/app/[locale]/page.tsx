'use client'

import { LanguageSelector } from '@/components/language-selector'
import { t } from '@/lib/i18n'
import { useParams } from 'next/navigation'

export default function Page() {
  const params = useParams()
  const locale = (params.locale as string) || 'en'

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-8 p-4">
      <div className="flex flex-col items-center gap-4">
        <h1 className="text-4xl font-bold">{t(locale as 'en' | 'ar', 'hello')}</h1>
        <div className="flex items-center gap-2">
          <label htmlFor="language" className="text-lg">
            {t(locale as 'en' | 'ar', 'selectLanguage')}
          </label>
          <LanguageSelector />
        </div>
      </div>
    </main>
  )
}
