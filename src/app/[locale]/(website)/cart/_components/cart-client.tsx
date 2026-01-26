"use client"

import SpecialBreadCrumb from "@/components/bread-crumb-component"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"
import Image from "next/image"
import image_placeholder from "@/assets/image_placeholder.jpg" 
import SpecialHeader from "@/components/special-header"
import { Button } from "@/components/ui/button"
import { Minus, Plus, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { useMemo } from "react"
import { useCartStore } from "@/store/cart"

// You'll need to replace this with your actual products fetching logic
// This is just a placeholder to demonstrate the structure
const useProducts = () => {
  // TODO: Replace with actual API call or product context
  // For now, returning empty array - you should fetch your products here
  return []
}

export default function CartClient() {
  const locale = useLocale()
  const { t } = getTranslator(locale)
  const { items, addItem, removeItem } = useCartStore()
  
  // TODO: Fetch actual products based on cart item IDs
  // You'll need to implement this based on your product fetching logic
  const products = useProducts()
  
  // Map cart items to product details
  const cartItemsWithDetails = useMemo(() => {
    return items.map(item => {
      // TODO: Find the actual product from your products array/API
      // const product = products.find(p => String(p.id) === item.id)
      
      // Placeholder until you implement product fetching
      return {
        id: item.id,
        name: "Product Name", // TODO: Get from product
        price: 0, // TODO: Get from product
        quantity: item.quantity,
        image: image_placeholder as any, // TODO: Get from product.images[0]?.url
      }
    })
  }, [items])

  const handleIncrease = (id: number) => {
    addItem(id, 1)
    toast.success(t("cart.quantityUpdated"))
  }

  const handleDecrease = (id: number, currentQuantity: number) => {
    if (currentQuantity === 1) {
      removeItem(id)
      toast.success(t("cart.itemRemoved"))
    } else {
      addItem(id, -1)
      toast.success(t("cart.quantityUpdated"))
    }
  }

  const handleRemove = (id: number) => {
    removeItem(id)
    toast.success(t("cart.itemRemoved"))
  }

  const subtotal = cartItemsWithDetails.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  )

  const shipping = cartItemsWithDetails.length > 0 ? 100 : 0
  const total = subtotal + shipping

  if (cartItemsWithDetails.length === 0) {
    return (
      <>
        <SpecialBreadCrumb locale={locale} />
        <SpecialHeader size="large" title={t("cart.title")} />
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">{t("cart.empty")}</p>
        </div>
      </>
    )
  }

  return (
    <>
      <SpecialBreadCrumb locale={locale} />
      <SpecialHeader size="large" title={t("cart.title")} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2 space-y-4">
          {cartItemsWithDetails.map(item => (
            <div
              key={item.id}
              className="flex gap-4 border rounded-lg p-4"
            >
              <Image
                src={item.image}
                alt={item.name}
                width={120}
                height={100}
                className="rounded-md aspect-square object-cover"
              />

              <div className="flex-1">
                <h3 className="font-medium">{item.name}</h3>
                <p className="text-sm text-gray-500">
                  {t("cart.price")}: {item.price} {t("currency")}
                </p>

                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-3">
                    <Button 
                      size="sm"
                      variant="outline"
                      className="h-8 w-8 p-0" 
                      aria-label={t("product.decrease")}
                      onClick={() => handleDecrease(item.id, item.quantity)}
                    >
                      <Minus size={16} />
                    </Button>
                    
                    <span className="font-semibold text-base min-w-7.5 text-center select-none">
                      {item.quantity}
                    </span>
                    
                    <Button 
                      size="sm"
                      variant="outline"
                      className="h-8 w-8 p-0" 
                      aria-label={t("product.increase")}
                      onClick={() => handleIncrease(item.id)}
                    >
                      <Plus size={16} />
                    </Button>
                  </div>

                  <button 
                    className="text-red-500 text-sm hover:underline flex items-center gap-1"
                    onClick={() => handleRemove(item.id)}
                  >
                    <Trash2 size={14} />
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