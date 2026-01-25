"use client"

import SpecialBreadCrumb from "@/components/bread-crumb-component"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"
import Image from "next/image"
import image_placeholder from "@/assets/image_placeholder.jpg" 
import SpecialHeader from "@/components/special-header"
import { Button } from "@/components/ui/button"

const dummyCartItems = [
  {
    id: 1,
    name: "خيمة صيفية كبيرة",
    price: 1200,
    quantity: 1,
    image: image_placeholder,
  },
  {
    id: 2,
    name: "خيمة شتوية مقاومة للماء",
    price: 2500,
    quantity: 2,
    image: image_placeholder,
  },
]

export default function CartClient() {
  const locale = useLocale()
  const { t } = getTranslator(locale)

  const subtotal = dummyCartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  )

  const shipping = 100
  const total = subtotal + shipping

  return (
    <>
      <SpecialBreadCrumb locale={locale} />
      <SpecialHeader size="large" title={t("cart.title")} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2 space-y-4">

          {dummyCartItems.map(item => (
            <div
              key={item.id}
              className="flex gap-4 border rounded-lg p-4"
            >
              <Image
                src={item.image}
                alt={item.name}
                width={120}
                height={100}
                className="rounded-md aspect-square"
              />

              <div className="flex-1">
                <h3 className="font-medium">{item.name}</h3>
                <p className="text-sm text-gray-500">
                  {t("cart.price")}: {item.price} {t("currency")}
                </p>

                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm">
                    {t("cart.quantity")}: {item.quantity}
                  </span>

                  <button className="text-red-500 text-sm hover:underline">
                    {t("cart.remove")}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT – CHECKOUT */}
        <div className="border rounded-lg p-4 h-fit">
          <h2 className="text-lg font-semibold mb-4">
            {t("cart.summary")}
          </h2>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>{t("cart.subtotal")}</span>
              <span>{subtotal} {t("currency")}</span>
            </div>

            <div className="flex justify-between">
              <span>{t("cart.shipping")}</span>
              <span>{shipping} {t("currency")}</span>
            </div>

            <hr />

            <div className="flex justify-between font-semibold">
              <span>{t("cart.total")}</span>
              <span>{total} {t("currency")}</span>
            </div>
          </div>

          <Button className="mt-4 w-full py-2 rounded-md">
            {t("cart.checkout")}
          </Button>
        </div>
      </div>
    </>
  )
}
