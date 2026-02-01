"use client";

import SpecialBreadCrumb from "@/components/bread-crumb-component";
import { useLocale } from "@/hooks/use-locale";
import { getTranslator } from "@/lib/i18n";
import { RenderElementLocale } from "@/helper/render-element-locale";
import Image from "next/image";
import SpecialHeader from "@/components/special-header";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useMemo } from "react";
import { useCartStore } from "@/store/cart";

export default function CartClient() {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const { items, addItem, decrementItem, removeItem } = useCartStore();

  const subtotal = useMemo(() => {
    return items.reduce((acc, item) => {
      const price = item.product_variation.offer
        ? item.product_variation.price - item.product_variation.offer
        : item.product_variation.price;
      return acc + price * item.quantity;
    }, 0);
  }, [items]);

  const shipping = items.length > 0 ? 100 : 0;
  const total = subtotal + shipping;

  const handleIncrease = (item: (typeof items)[0]) => {
    if (item.quantity >= item.product_variation.stock_quantity) return;
    addItem({
      id: item.id,
      quantity: 1,
      product: {
        name_ar: item.product.name_ar,
        name_en: item.product.name_en,
        slug_ar: item.product.slug_ar,
        slug_en: item.product.slug_en,
        images: item.product.images,
      },
      product_variation: item.product_variation,
    });
    toast.success(t("cart.quantityUpdated"));
  };

  const handleDecrease = (item: (typeof items)[0]) => {
    const willRemove = item.quantity <= 1;
    decrementItem(item.id);
    toast.success(
      willRemove ? t("cart.itemRemoved") : t("cart.quantityUpdated"),
    );
  };

  const handleRemove = (id: number) => {
    removeItem(id);
    toast.success(t("cart.itemRemoved"));
  };

  if (items.length === 0) {
    return (
      <>
        <SpecialBreadCrumb locale={locale} />
        <SpecialHeader size="large" title={t("cart.title")} />
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">{t("cart.empty")}</p>
        </div>
      </>
    );
  }

  return (
    <>
      <SpecialBreadCrumb locale={locale} />
      <SpecialHeader size="large" title={t("cart.title")} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => {
            const effectivePrice = item.product_variation.offer
              ? item.product_variation.price - item.product_variation.offer
              : item.product_variation.price;

            return (
              <div key={item.id} className="flex gap-4 border rounded-lg p-4">
                <Image
                  src={item.product.images[0]?.url}
                  alt={RenderElementLocale("name", locale, item)}
                  width={120}
                  height={100}
                  className="rounded-md aspect-square object-cover"
                />

                <div className="flex-1 min-w-0">
                  <h3 className="font-medium truncate">
                    {RenderElementLocale("name", locale, item)}
                  </h3>

                  {/* Variation details: color + size */}
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    {item.product_variation.color && (
                      <span className="flex items-center gap-1.5 text-sm text-gray-500">
                        <span
                          className="inline-block w-4 h-4 rounded-full border border-gray-300"
                          style={{
                            backgroundColor: item.product_variation.color.code,
                          }}
                        />
                        {RenderElementLocale(
                          "name",
                          locale,
                          item.product_variation.color,
                        )}
                      </span>
                    )}
                    {item.product_variation.color &&
                      item.product_variation.size && (
                        <span className="text-gray-300">|</span>
                      )}
                    {item.product_variation.size && (
                      <span className="text-sm text-gray-500">
                        {RenderElementLocale(
                          "name",
                          locale,
                          item.product_variation.size,
                        )}
                      </span>
                    )}
                  </div>

                  {/* Price row */}
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm font-medium">
                      {effectivePrice} {t("currency")}
                    </span>
                    {item.product_variation.offer !== 0 && (
                      <span className="text-xs text-gray-400 line-through">
                        {item.product_variation.price} {t("currency")}
                      </span>
                    )}
                  </div>

                  {/* Controls */}
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border border-(--main-hover-color) rounded-md gap-3">
                      <Button
                        size="sm"
                        className="p-0 rounded-s-sm border border-(--main-color) rounded-e-none"
                        onClick={() => handleDecrease(item)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={16} />
                      </Button>

                      <span className="font-semibold text-base min-w-7.5 text-center select-none">
                        {item.quantity}
                      </span>

                      <Button
                        size="sm"
                        className="p-0 rounded-s-none border border-(--main-color) rounded-e-sm"
                        onClick={() => handleIncrease(item)}
                        disabled={
                          item.quantity >= item.product_variation.stock_quantity
                        }
                        aria-label="Increase quantity"
                      >
                        <Plus size={16} />
                      </Button>
                    </div>

                    <button
                      className="text-red-500 cursor-pointer text-sm hover:underline flex items-center gap-1"
                      onClick={() => handleRemove(item.id)}
                    >
                      <Trash2 size={14} />
                      {t("cart.remove")}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT – CHECKOUT */}
        <div className="border rounded-lg p-4 h-fit">
          <h2 className="text-lg font-semibold mb-4">{t("cart.summary")}</h2>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>{t("cart.subtotal")}</span>
              <span>
                {subtotal} {t("currency")}
              </span>
            </div>

            <div className="flex justify-between">
              <span>{t("cart.shipping")}</span>
              <span>
                {shipping} {t("currency")}
              </span>
            </div>

            <hr />

            <div className="flex justify-between font-semibold">
              <span>{t("cart.total")}</span>
              <span>
                {total} {t("currency")}
              </span>
            </div>
          </div>

          <Button className="mt-4 h-12 font-bold w-full py-2 rounded-md">
            {t("cart.checkout")}
          </Button>
        </div>
      </div>
    </>
  );
}
