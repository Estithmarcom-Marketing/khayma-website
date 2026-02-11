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
import { useQuery } from "@tanstack/react-query"
import { getFAQClient } from "@/lib/apis/faqClient"
import useAxios from "@/hooks/use-axios"

export default function FAQ() {
  const locale = useLocale()
  const { t } = getTranslator(locale)
  const Axios = useAxios()

  const { data: faq } = useQuery({
    queryKey: ["faq"],
    queryFn: () => getFAQClient(Axios),
  });

  if(faq?.length === 0) return null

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
