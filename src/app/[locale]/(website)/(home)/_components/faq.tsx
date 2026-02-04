"use client"

import SpecialHeader from "@/components/special-header"
import dynamic from "next/dynamic"

export const Accordion = dynamic(
  () => import("@/components/ui/accordion").then((mod) => mod.Accordion),
  { ssr: false },
)

export const AccordionItem = dynamic(
  () => import("@/components/ui/accordion").then((mod) => mod.AccordionItem),
  { ssr: false },
)

export const AccordionTrigger = dynamic(
  () => import("@/components/ui/accordion").then((mod) => mod.AccordionTrigger),
  { ssr: false },
)

export const AccordionContent = dynamic(
  () => import("@/components/ui/accordion").then((mod) => mod.AccordionContent),
  { ssr: false },
)
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"
import { RenderElementLocale } from "@/helper/render-element-locale"
import { FAQType } from "@/lib/types/faq"

export default function FAQ({ faq }: { faq?: FAQType[] }) {
  const locale = useLocale()
  const { t } = getTranslator(locale)
  return (
    <div>
      <SpecialHeader size="large" title={t("faq.title")} />
      <Accordion type="single" collapsible className="w-full mt-10">
        {faq?.map((faq) => (
          <AccordionItem key={faq.id} value={faq.id}>
            <AccordionTrigger className="cursor-pointer">
              {RenderElementLocale("question", locale, faq)}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {RenderElementLocale("answer", locale, faq)}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}
