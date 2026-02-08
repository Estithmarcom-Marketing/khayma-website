"use client";

import { getTranslator } from "@/lib/i18n";
import { useLocale } from "@/hooks/use-locale";
import SpecialBreadCrumb from "@/components/bread-crumb-component";
import { useQueryClient } from "@tanstack/react-query";
import useAxios from "@/hooks/use-axios";

export default function MyOrdersClient() {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const queryClient = useQueryClient();
  const Axios = useAxios();

  return (
    <div>
      <SpecialBreadCrumb locale={locale} />
    </div>
  );
}
