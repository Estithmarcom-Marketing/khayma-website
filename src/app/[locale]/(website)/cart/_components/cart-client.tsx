"use client";

import Spinner from "@/components/spinner";
import { Button } from "@/components/ui/button";
import { RenderElementLocale } from "@/helper/render-element-locale";
import truncateText from "@/helper/truncate-text";
import image_placeholder from "@/assets/image_placeholder.jpg";
import { getTranslator } from "@/lib/i18n";
import { useLocale } from "@/hooks/use-locale";
import { CartItemType } from "@/lib/types/cart";
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { useCartOperations } from "@/hooks/use-cart-operations";
import { useUserCart } from "@/lib/queries/useUserCart";
import SpecialBreadCrumb from "@/components/bread-crumb-component";
import SpecialHeader from "@/components/special-header";
import { useCurrentUser } from "@/lib/queries/useCurrentUser";
import { useCartStore } from "@/store/cart";
import CurrencySVG from "@/components/currencySVG";

export default function CartClient() {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const zustandCartItems = useCartStore((state) => state.items);

  const {
    incrementQuantity,
    decrementQuantity,
    removeFromCart,
    isItemLoading,
  } = useCartOperations(t);

  const {
    data: cart,
    isFetching: isFetchingCart,
    isLoading: isLoadingCart,
  } = useUserCart();

  const { data: user, isLoading: isUserLoading } = useCurrentUser();
  const cartItems = user && cart ? cart : zustandCartItems;

  const subtotal = useMemo(() => {
    return cartItems?.reduce((acc, item) => {
      const price = item.product_variation.offer
        ? item.product_variation.price - item.product_variation.offer
        : item.product_variation.price;
      return acc + price * item.quantity;
    }, 0);
  }, [cartItems]);

  const handleIncrease = (item: CartItemType) => {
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

  const handleDecrease = (item: CartItemType) => {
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

  if (isUserLoading || isLoadingCart) {
    return (
      <div className="pt-5">
        <div className="mb-6">
          <div className="h-8 w-48 mb-5 bg-gray-200 rounded animate-pulse"></div>
          <div className="h-8 w-48 bg-gray-200 rounded animate-pulse"></div>
          <div className="h-4 w-24 bg-gray-200 rounded animate-pulse mt-2"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="flex flex-col gap-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="flex flex-col sm:flex-row gap-4 border rounded-lg p-4 bg-white shadow-sm"
                >
                  <div className="w-full sm:w-24 h-24 bg-gray-200 rounded-md animate-pulse shrink-0"></div>

                  <div className="flex-1 min-w-0 flex flex-col gap-2">
                    <div className="h-5 bg-gray-200 rounded animate-pulse w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded animate-pulse w-1/2"></div>
                    <div className="h-4 bg-gray-200 rounded animate-pulse w-1/3"></div>
                    <div className="h-4 bg-gray-200 rounded animate-pulse w-1/4"></div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="h-9 w-32 bg-gray-200 rounded-md animate-pulse"></div>
                      <div className="h-6 w-16 bg-gray-200 rounded animate-pulse"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="border rounded-lg p-5 bg-white shadow-sm sticky top-4">
              <div className="h-6 w-32 bg-gray-200 rounded animate-pulse mb-4"></div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between">
                  <div className="h-4 w-20 bg-gray-200 rounded animate-pulse"></div>
                  <div className="h-4 w-24 bg-gray-200 rounded animate-pulse"></div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="h-4 w-20 bg-gray-200 rounded animate-pulse"></div>
                  <div className="h-4 w-32 bg-gray-200 rounded animate-pulse"></div>
                </div>
                <div className="border-t pt-3">
                  <div className="flex items-center justify-between">
                    <div className="h-5 w-16 bg-gray-200 rounded animate-pulse"></div>
                    <div className="h-6 w-28 bg-gray-200 rounded animate-pulse"></div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="h-11 w-full bg-gray-200 rounded-lg animate-pulse"></div>
                <div className="h-11 w-full bg-gray-200 rounded-lg animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <SpecialBreadCrumb locale={locale} />
      <div className="mb-6">
        <SpecialHeader size="large" title={t("cart.title")} />
        {cartItems && cartItems.length > 0 && (
          <p className="text-sm text-gray-500 mt-1">
            {cartItems.length}{" "}
            {cartItems.length === 1 ? t("cart.item") : t("cart.items")}
          </p>
        )}
      </div>

      {cartItems && cartItems.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="flex flex-col gap-4">
              {cartItems.map((item) => {
                const effectivePrice = item.product_variation.offer
                  ? item.product_variation.price - item.product_variation.offer
                  : item.product_variation.price;

                const isLoading = isItemLoading(item.id);

                return (
                  <div
                    key={item.id}
                    className="flex flex-col sm:flex-row gap-4 border rounded-lg p-4 bg-white shadow-sm"
                  >
                    <Link
                      className="w-24 h-24 shrink-0"
                      href={`/product-details/${RenderElementLocale("slug", locale, item.product)}`}
                    >
                      <Image
                        src={item.product.images?.[0]?.url || image_placeholder}
                        alt={
                          RenderElementLocale("name", locale, item) ||
                          "image placeholder"
                        }
                        width={96}
                        height={96}
                        className="rounded-md aspect-square object-cover w-full h-full"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col gap-2">
                      <Link
                        href={`/product-details/${RenderElementLocale("slug", locale, item.product)}`}
                      >
                        <h4 className="text-sm font-semibold text-gray-800 hover:text-(--main-color) transition-colors">
                          {truncateText(
                            RenderElementLocale("name", locale, item.product),
                            80,
                          )}
                        </h4>
                      </Link>

                      <p className="text-xs text-gray-600">
                        {RenderElementLocale("name", locale, item)}
                      </p>

                      <div className="flex flex-wrap items-center gap-2">
                        {item.product_variation.color && (
                          <span className="flex items-center gap-1.5 text-xs text-gray-500">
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
                          <span className="text-xs text-gray-500">
                            {RenderElementLocale(
                              "name",
                              locale,
                              item.product_variation.size,
                            )}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-sm flex gap-1 items-end font-bold text-gray-800">
                          <span>{effectivePrice}</span>{" "}
                          <CurrencySVG size={18} color="black" />
                        </span>
                        {item.product_variation.offer !== 0 && (
                          <span className="text-xs text-black flex gap-1 items-center line-through">
                            <span>{item.product_variation.price}</span>{" "}
                            <CurrencySVG size={12} color="black" />
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-(--main-hover-color) rounded-md gap-3">
                          <Button
                            size="sm"
                            className="p-0 rounded-s-sm border border-(--main-color) rounded-e-none"
                            onClick={() => handleDecrease(item)}
                            disabled={isLoading || isFetchingCart}
                            aria-label={t("cart.decreaseQuantity")}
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
                              isFetchingCart ||
                              item.quantity >=
                                item.product_variation.stock_quantity
                            }
                            aria-label={t("cart.increaseQuantity")}
                          >
                            {isLoading ? (
                              <Spinner size={16} />
                            ) : (
                              <Plus size={16} />
                            )}
                          </Button>
                        </div>

                        <button
                          className="text-red-500 cursor-pointer text-sm hover:underline flex items-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
                          disabled={isLoading || isFetchingCart}
                          onClick={() =>
                            handleRemove(item.id, item.product_variation.id)
                          }
                        >
                          {isLoading ? (
                            <Spinner size={14} />
                          ) : (
                            <>
                              <Trash2 size={14} />
                              <span className="text-xs">
                                {t("cart.remove")}
                              </span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="border rounded-lg p-5 bg-white shadow-sm sticky top-4">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                {t("cart.summary")}
              </h2>

              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">{t("cart.subtotal")}</span>
                  <span className="font-semibold text-black flex gap-1 items-end">
                    <span>{subtotal}</span>{" "}
                    <CurrencySVG size={18} color="black" />
                  </span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">{t("cart.shipping")}</span>
                  <span className="text-gray-500 text-xs">
                    {t("cart.shippingCalculated")}
                  </span>
                </div>

                <div className="border-t pt-3">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-800">
                      {t("cart.total")}
                    </span>
                    <span className="text-lg font-bold text-black flex gap-1 items-end">
                      <span>{subtotal}</span>{" "}
                      <CurrencySVG size={24} color="black" />
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <Link
                  href="/checkout"
                  className="w-full text-center text-sm font-semibold text-white bg-(--main-color) rounded-lg py-3 hover:opacity-90 transition-opacity"
                >
                  {t("cart.checkout")}
                </Link>
                <Link
                  href="/shop"
                  className="w-full text-center text-sm font-medium text-(--main-color) border border-gray-200 rounded-lg py-3 hover:bg-gray-50 transition-colors"
                >
                  {t("cart.continueShopping")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center">
            <ShoppingCart size={48} className="text-gray-300" />
          </div>
          <h2 className="text-xl font-semibold text-gray-800">
            {t("cart.empty")}
          </h2>
          <p className="text-sm text-gray-500 text-center max-w-md">
            {t("cart.emptyDescription")}
          </p>
          <Link
            href="/shop"
            className="mt-4 px-6 py-3 text-sm font-semibold text-white bg-(--main-color) rounded-lg hover:opacity-90 transition-opacity"
          >
            {t("cart.startShopping")}
          </Link>
        </div>
      )}
    </div>
  );
}
