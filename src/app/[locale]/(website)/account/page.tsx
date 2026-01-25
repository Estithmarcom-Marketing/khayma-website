"use client"

import SpecialBreadCrumb from "@/components/bread-crumb-component"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n";
import AccountClient from "./_components/account-client";

export default function ShopPage(){
  const locale = useLocale();
  const { t } = getTranslator(locale);
  return(
    <div className="container">
      <SpecialBreadCrumb locale={locale} />
      <AccountClient />
    </div>
  )
}