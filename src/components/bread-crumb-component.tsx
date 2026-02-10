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

const isId = (segment: string): boolean => {
  const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  
  const numericPattern = /^\d+$/;
  
  const hashPattern = /^[a-z0-9]{15,}$/i;
  
  return uuidPattern.test(segment) || numericPattern.test(segment) || hashPattern.test(segment);
};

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
          
          const displaySegment = isId(segment) 
            ? segment 
            : (t(`breadCrumb.${segment}` as any) as string)

          return (
            <React.Fragment key={index}>
              <BreadcrumbSeparator className={locale === "ar" ? "rotate-180" : ""} />
              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbPage className='break-all'>{displaySegment}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink href={buildPath(index)}>
                    {displaySegment}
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