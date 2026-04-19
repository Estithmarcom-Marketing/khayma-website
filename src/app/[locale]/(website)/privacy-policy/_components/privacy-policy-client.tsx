"use client";

import SpecialBreadCrumb from "@/components/bread-crumb-component";
import SpecialHeader from "@/components/special-header";
import { useLocale } from "@/hooks/use-locale";
import { getTranslator } from "@/lib/i18n";
import { StaticPagesType } from "@/lib/types/static-pages";

export default function PrivatePolicyClient({page}: {page: StaticPagesType}) {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  return (
    <>
      <div className="container">
        <SpecialBreadCrumb locale={locale} />
        <SpecialHeader size="large" title={t("sidebar.privacy")} />
      </div>
    </>
  );
}
