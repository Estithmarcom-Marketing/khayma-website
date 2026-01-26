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

const faqs = [
  {
    question: "هل المنتجات أصلية؟",
    answer: "نعم، جميع المنتجات أصلية 100% ومضمونة من المصدر.",
  },
  {
    question: "ما مدة الشحن؟",
    answer: "مدة الشحن من 2 إلى 5 أيام عمل داخل جميع المحافظات.",
  },
  {
    question: "هل يمكن الاستبدال أو الاسترجاع؟",
    answer: "نعم، يمكن الاستبدال أو الاسترجاع خلال 14 يومًا من تاريخ الاستلام.",
  },
  {
    question: "ما طرق الدفع المتاحة؟",
    answer: "نوفر الدفع عند الاستلام، والدفع الإلكتروني عبر البطاقات البنكية.",
  },
]

export default function FAQ({ faq }: { faq?: any }) {
  const locale = useLocale()
  const { t } = getTranslator(locale)
  return (
    <div>
      <SpecialHeader size="large" title={t("faq.title")} />
      <Accordion type="single" collapsible className="w-full mt-10">
        {faqs.map((faq, index) => (
          <AccordionItem key={index} value={`item-${index}`}>
            <AccordionTrigger className="cursor-pointer">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}
