"use client"

import React from 'react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { usePathname } from 'next/navigation';
import { getTranslator, type Locale } from '@/lib/i18n';
import { Home } from 'lucide-react';

interface TranslatedBreadcrumbProps {
  locale: Locale;
}

export default function SpecialBreadCrumb({ locale }: TranslatedBreadcrumbProps) {
  const pathname = usePathname()
  const { t } = getTranslator(locale)

  const pathWithoutLocale = pathname.replace(`/${locale}`, "")
  const pathSegments = pathWithoutLocale.split("/").filter(Boolean)

  const buildPath = (index: number) => {
    return `/${locale}/${pathSegments.slice(0, index + 1).join("/")}`
  }

  return (
    <Breadcrumb>
      <BreadcrumbList className='py-5'>
        <BreadcrumbItem>
          <BreadcrumbLink className='flex gap-2 items-center' href={`/${locale}`}>
            <Home size={18} /> {t("breadCrumb.home")}
          </BreadcrumbLink>
        </BreadcrumbItem>

        {pathSegments.map((segment, index) => {
          const isLast = index === pathSegments.length - 1
          const translatedSegment = (t(`breadCrumb.${segment}` as any) as string) || segment

          return (
            <React.Fragment key={index}>
              <BreadcrumbSeparator className={locale === "ar" ? "rotate-180" : ""} />
              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbPage>{translatedSegment}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink href={buildPath(index)}>
                    {translatedSegment}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </React.Fragment>
          )
        })}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
