"use client";

import Spinner from "@/components/spinner";
import { Button } from "@/components/ui/button";
import { RenderElementLocale } from "@/helper/render-element-locale";
import truncateText from "@/helper/truncate-text";
import image_placeholder from "@/assets/image_placeholder.jpg";
import { getTranslator } from "@/lib/i18n";
import { useLocale } from "@/hooks/use-locale";
import { CartItemType } from "@/lib/types/cart";
import { Minus, Plus, ShoppingCart, Trash2, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo } from "react";
import { useCartOperations } from "@/hooks/use-cart-operations";
import CurrencySVG from "@/components/currencySVG";

type CartProps = {
  isCartOpen: boolean;
  setIsCartOpen: (isCartOpen: boolean) => void;
  cartLength: number;
  cartItems: CartItemType[];
};

export default function Cart({
  isCartOpen,
  setIsCartOpen,
  cartLength,
  cartItems,
}: CartProps) {
  const locale = useLocale();
  const { t } = getTranslator(locale);

  const {
    incrementQuantity,
    decrementQuantity,
    removeFromCart,
    isItemLoading,
  } = useCartOperations(t);

  const subtotal = useMemo(() => {
    return cartItems.reduce((acc, item) => {
      const price = item.product_variation.offer
        ? item.product_variation.price - item.product_variation.offer
        : item.product_variation.price;
      return acc + price * item.quantity;
    }, 0);
  }, [cartItems]);

  const handleIncrease = (item: (typeof cartItems)[0]) => {
    if (item.quantity >= item.product_variation.stock_quantity) return;

    incrementQuantity(
      {
        id: item.id,
        quantity: item.quantity,
        product: {
          name_ar: item.product.name_ar,
          name_en: item.product.name_en,
          slug_ar: item.product.slug_ar,
          slug_en: item.product.slug_en,
          images: item.product.images,
        },
        product_variation: item.product_variation,
      },
      t("cart.quantityUpdated"),
    );
  };

  const handleDecrease = (item: (typeof cartItems)[0]) => {
    decrementQuantity(
      {
        id: item.id,
        quantity: item.quantity,
        product: {
          name_ar: item.product.name_ar,
          name_en: item.product.name_en,
          slug_ar: item.product.slug_ar,
          slug_en: item.product.slug_en,
          images: item.product.images,
        },
        product_variation: item.product_variation,
      },
      t("cart.quantityUpdated"),
      t("cart.itemRemoved"),
    );
  };

  const handleRemove = (id: number, variation_id: number) => {
    removeFromCart(id, variation_id, t("cart.itemRemoved"));
  };

  useEffect(() => {
    if (isCartOpen && cartItems.length === 0) {
      setIsCartOpen(false);
    }
  }, [cartItems.length, isCartOpen, setIsCartOpen]);

  return (
    <aside
      className={`fixed top-0 end-0 h-full w-90 max-w-[90vw] bg-white shadow-xl z-50 flex flex-col transition-transform duration-500 ease-out ${
        isCartOpen
          ? "translate-x-0"
          : locale === "ar"
            ? "-translate-x-full"
            : "translate-x-full"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b">
        <h3 className="text-sm font-semibold text-gray-800">
          {locale === "ar" ? "عربة التسوق" : "Your Cart"}
        </h3>
        <div className="flex items-center gap-3">
          {cartLength > 0 && (
            <span className="text-[11px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
              {cartLength}{" "}
              {locale === "ar" ? "منتج" : cartLength === 1 ? "item" : "items"}
            </span>
          )}
          <button
            onClick={() => setIsCartOpen(false)}
            className="text-gray-400 hover:text-gray-600 transition-colors"
            aria-label={locale === "ar" ? "إغلاق" : "Close"}
          >
            <X size={20} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4">
        {cartItems.length > 0 ? (
          <div className="flex flex-col gap-4">
            {cartItems.map((item) => {
              const effectivePrice = item.product_variation.offer
                ? item.product_variation.price - item.product_variation.offer
                : item.product_variation.price;

              const isLoading = isItemLoading(item.id);

              return (
                <div
                  key={item.id}
                  className="flex flex-col gap-3 border rounded-lg p-3"
                >
                  <div className="flex gap-4">
                    <Link
                      className="w-20 h-20 shrink-0"
                      onClick={() => setIsCartOpen(false)}
                      href={`/product-details/${RenderElementLocale("slug", locale, item.product)}`}
                    >
                      <Image
                        src={item.product.images?.[0]?.url || image_placeholder}
                        alt={
                          RenderElementLocale("name", locale, item) ||
                          "image placeholder"
                        }
                        width={80}
                        height={80}
                        className="rounded-md aspect-square object-cover"
                      />
                    </Link>
                    <h4>
                      {truncateText(
                        RenderElementLocale("name", locale, item.product),
                        60,
                      )}
                    </h4>
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-medium text-gray-800 truncate">
                      {RenderElementLocale("name", locale, item)}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 mt-0.5">
                      {item.product_variation.color && (
                        <span className="flex items-center gap-1.5 text-[11px] text-gray-500">
                          <span
                            className="inline-block w-3 h-3 rounded-full border border-gray-300 shrink-0"
                            style={{
                              backgroundColor:
                                item.product_variation.color.code,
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
                        <span className="text-[11px] text-gray-500">
                          {RenderElementLocale(
                            "name",
                            locale,
                            item.product_variation.size,
                          )}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 mt-1">
                      <span className="flex text-(--main-color) gap-1 items-end font-semibold">
                        <span>{effectivePrice}</span>{" "}
                        <CurrencySVG size={22} color="main" />
                      </span>
                      {item.product_variation.offer !== 0 && (
                        <span className="text-[11px] flex gap-1 items-center text-gray-400 line-through">
                          <span>{item.product_variation.price}</span>{" "}
                          <CurrencySVG size={12} color="black" />
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-(--main-hover-color) rounded-md gap-3">
                        <Button
                          size="sm"
                          className="p-0 rounded-s-sm border border-(--main-color) rounded-e-none"
                          onClick={() => handleDecrease(item)}
                          disabled={isLoading}
                          aria-label="Decrease quantity"
                        >
                          {isLoading ? (
                            <Spinner size={16} />
                          ) : (
                            <Minus size={16} />
                          )}
                        </Button>

                        <span className="font-semibold text-base min-w-7.5 text-center select-none">
                          {item.quantity}
                        </span>

                        <Button
                          size="sm"
                          className="p-0 rounded-s-none border border-(--main-color) rounded-e-sm"
                          onClick={() => handleIncrease(item)}
                          disabled={
                            isLoading ||
                            item.quantity >=
                              item.product_variation.stock_quantity
                          }
                          aria-label="Increase quantity"
                        >
                          {isLoading ? (
                            <Spinner size={16} />
                          ) : (
                            <Plus size={16} />
                          )}
                        </Button>
                      </div>

                      <button
                        className="text-red-500 cursor-pointer text-sm hover:underline flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={isLoading}
                        aria-label={
                          locale === "en" ? "remove item" : "حذف المنتج"
                        }
                        onClick={() =>
                          handleRemove(item.id, item.product_variation.id)
                        }
                      >
                        {isLoading ? (
                          <Spinner size={14} />
                        ) : (
                          <Trash2 size={14} />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full py-16 gap-3">
            <ShoppingCart size={40} className="text-gray-200" />
            <p className="text-[13px] text-gray-400">{t("cart.empty")}</p>
          </div>
        )}
      </div>

      {/* Sticky Footer */}
      {cartItems.length > 0 && (
        <div className="px-5 py-4 border-t bg-white flex flex-col gap-3">
          {/* Subtotal */}
          <div className="flex items-center justify-between">
            <span className="text-[13px] text-gray-500">
              {locale === "ar" ? "المجموع الفرعي" : "Subtotal"}
            </span>
            <span className="text-lg font-semibold text-black flex gap-1 items-end">
              <span>{subtotal}</span>
              <CurrencySVG size={24} color="black" />
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <Link
              href="/cart"
              onClick={() => setIsCartOpen(false)}
              className="w-full text-center text-[13px] font-medium text-(--main-color) border border-gray-200 rounded-lg py-2.5 hover:bg-gray-50 transition-colors"
            >
              {locale === "ar" ? "عرض كل العربة" : "View All Cart"}
            </Link>
            <Link
              href="/checkout"
              onClick={() => setIsCartOpen(false)}
              className="w-full text-center text-[13px] font-semibold text-white bg-(--main-color) rounded-lg py-2.5 hover:opacity-90 transition-opacity"
            >
              {t("cart.checkout")}
            </Link>
          </div>
        </div>
      )}
    </aside>
  );
}
