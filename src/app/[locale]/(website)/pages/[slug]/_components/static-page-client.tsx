"use client";

import SpecialBreadCrumb from "@/components/bread-crumb-component";
import SpecialHeader from "@/components/special-header";
import { RenderElementLocale } from "@/helper/render-element-locale";
import { useLocale } from "@/hooks/use-locale";
import { getTranslator } from "@/lib/i18n";
import { StaticPagesType } from "@/lib/types/static-pages";

export default function StaticPageClient({ page }: { page: StaticPagesType }) {
  const locale = useLocale();
  const cleanContent = RenderElementLocale("content", locale, page)
    .replace(/&nbsp;/g, " ")
    .replace(/\u00A0/g, " ");
  return (
    <>
      <div className="container mt-5!">
        <SpecialHeader
          size="large"
          title={RenderElementLocale("title", locale, page)}
        />
        <div
          className="mt-5 prose max-w-none"
          style={{ wordBreak: "break-word", overflowWrap: "break-word" }}
          dangerouslySetInnerHTML={{ __html: cleanContent }}
        />
      </div>
    </>
  );
}
