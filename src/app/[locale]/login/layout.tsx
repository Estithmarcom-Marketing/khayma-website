import { LanguageSelector } from "@/components/language-selector"
import { getTranslator } from "@/lib/i18n"
import { LocaleType } from "@/lib/types/locale"
import logoImg from "@/assets/alkhimah-logo-1.png"
import Image from "next/image"
import Link from "next/link"

interface LocaleLayoutProps {
  children: React.ReactNode
  params: Promise<{ locale: LocaleType }>
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params
  const { t } = getTranslator(locale)

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-8 p-4">
      <div className="flex flex-col w-80 items-center gap-4">
        <Image src={logoImg.src} loading="eager" alt="alkimah logo" width={110} height={100} />
        <div className="p-2 bg-[#767575]">
          <h1 className="font-bold bg-white py-2 px-20">{t('login.title')}</h1>
        </div>
        
        {children}
        
        <ul className="flex gap-2 justify-between items-center">
          <li>
            <Link 
              className="text-[10px] text-[#666] hover:underline" 
              href={`/${locale}/privacy`}
            >
              {t('footer.privacy')}
            </Link>
          </li>
          <li className="text-[10px] text-[#666]">|</li>
          <li>
            <Link 
              className="text-[10px] text-[#666] hover:underline" 
              href={`/${locale}/terms`}
            >
              {t('footer.terms')}
            </Link>
          </li>
          <li className="text-[10px] text-[#666]">|</li>
          <li>
            <Link 
              className="text-[10px] text-[#666] hover:underline" 
              href={`/${locale}/help`}
            >
              {t('footer.help')}
            </Link>
          </li>
        </ul>
        <LanguageSelector />
      </div>
    </div>
  )
}