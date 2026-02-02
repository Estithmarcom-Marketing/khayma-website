"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/hooks/use-locale";
import { getTranslator } from "@/lib/i18n";
import logoImg from "@/assets/alkhimah-logo-1.png";
import {
  BadgeInfo,
  EyeOff,
  Heart,
  Home,
  Minus,
  Plus,
  ShoppingCart,
  Store,
  Tent,
  TicketCheck,
  User,
  X,
  Trash2,
} from "lucide-react";
import SearchInput from "./search-input";
import WebsiteSideBar from "./side-bar";
import dynamic from "next/dynamic";
import { useQuery } from "@tanstack/react-query";
import useAxios from "@/hooks/use-axios";
import { getUserClient } from "@/lib/apis/authClient";
import { useCartStore } from "@/store/cart";
import { toast } from "sonner";
import { RenderElementLocale } from "@/helper/render-element-locale";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { getCartItems } from "@/lib/apis/cart";
import truncateText from "@/helper/truncate-text";
import { getFavouriteItems } from "@/lib/apis/favourite";

const LanguageSelector = dynamic(
  () =>
    import("@/components/language-selector").then((mod) => ({
      default: mod.LanguageSelector,
    })),
  { ssr: false },
);

export default function NavBar() {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const Axios = useAxios();
  const zustandCartItems = useCartStore((state) => state.items);
  const addItem = useCartStore((state) => state.addItem);
  const decrementItem = useCartStore((state) => state.decrementItem);
  const removeItem = useCartStore((state) => state.removeItem);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const { data: user } = useQuery({
    queryKey: ["currentUser"],
    queryFn: () => getUserClient(Axios),
    staleTime: Infinity,
    gcTime: Infinity,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  const { data: cart } = useQuery({
    queryKey: ["currentUser", "cart"],
    queryFn: () => getCartItems(Axios),
    staleTime: Infinity,
    gcTime: Infinity,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  const { data: favourites, isLoading: isLoadingFavourites } = useQuery({
    queryKey: ["currentUser", "favorites"],
    queryFn: () => getFavouriteItems(Axios),
    staleTime: Infinity,
    gcTime: Infinity,
    retry: false,
  });

  const cartItems = user && cart ? cart : zustandCartItems;
  const cartLength = cartItems.length;

  const navigation = [
    {
      title: t("sidebar.home"),
      url: "/",
      icon: Home,
    },
    {
      title: t("sidebar.shop"),
      url: "/shop",
      icon: Store,
    },
    {
      title: t("sidebar.tentDetailing"),
      url: "/",
      icon: Tent,
    },
    {
      title: t("sidebar.privacy"),
      url: "/profile",
      icon: EyeOff,
    },
    {
      title: t("sidebar.terms"),
      url: "/",
      icon: TicketCheck,
    },
    {
      title: t("sidebar.help"),
      url: "/",
      icon: BadgeInfo,
    },
  ];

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

  const handleDecrease = (item: (typeof cartItems)[0]) => {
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

  return (
    <>
      <nav className="bg-white py-1 border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center flex-wrap gap-x-5 justify-between min-h-16">
            <div className="sm:hidden min-w-[63.72px]">
              <WebsiteSideBar navigation={navigation} />
            </div>
            <Link href={`/`} className="flex items-center">
              <Image
                src={logoImg.src}
                alt="alkimah logo"
                width={120}
                height={54}
                style={{ width: "auto" }}
                className="object-contain"
              />
            </Link>

            <div className="flex-1 my-2 min-w-75 search-wrapper sm:min-w-80.25 order-3 lg:order-0">
              <SearchInput />
            </div>

            <div className="flex items-center gap-3">
              {user ? (
                <button className="text-[#666] cursor-pointer hidden sm:flex text-[12px] gap-2 items-center hover:underline">
                  {t("welcome") + `, ${user.name}`}
                </button>
              ) : (
                <Link
                  href={`/login`}
                  className="text-[#666] hidden sm:flex text-[12px] gap-2 items-center hover:underline"
                >
                  <span>
                    <User size={18} />
                  </span>
                  {t("login.title")}
                </Link>
              )}

              <span className="text-[#666] hidden sm:block text-sm">|</span>

              <Link
                className="text-[#666] relative cursor-pointer flex items-center"
                aria-label={locale === "ar" ? "المفضلة" : "favorite"}
                href={`/`}
              >
                <Heart size={18} />
                {(favourites?.length ?? 0) > 0 && (
                  <span className="absolute -top-2 -end-2 text-[10px] min-w-4.5 h-4.5 flex justify-center items-center bg-(--main-color) rounded-full text-white">
                    {favourites!.length}
                  </span>
                )}
              </Link>

              <span className="text-[#666] text-sm">|</span>

              <button
                className="text-[#666] relative cursor-pointer flex items-center"
                aria-label={locale === "ar" ? "عربة التسوق" : "shopping cart"}
                onClick={() => setIsCartOpen(true)}
              >
                {cartLength !== 0 && (
                  <span className="absolute -top-2 -end-2 text-[10px] min-w-4.5 h-4.5 flex justify-center items-center bg-(--main-color) rounded-full text-white">
                    {cartLength}
                  </span>
                )}
                <ShoppingCart size={18} />
              </button>

              <div className="hidden sm:block">
                <LanguageSelector />
              </div>
            </div>
          </div>
          <ul className="gap-6 hidden sm:flex flex-wrap py-3 items-center">
            {navigation.map((item, index) => (
              <li key={index}>
                <Link
                  className="text-[12px] flex items-center gap-2 text-[#666] hover:text-(--main-color) duration-300"
                  href={item.url}
                >
                  <item.icon size={18} />
                  <span>{item.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <div
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-500 ${
          isCartOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsCartOpen(false)}
      />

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
                          src={item.product.images[0]?.url}
                          alt={RenderElementLocale("name", locale, item)}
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
                        <span className="text-[12px] font-semibold text-gray-800">
                          {effectivePrice} {t("currency")}
                        </span>
                        {item.product_variation.offer !== 0 && (
                          <span className="text-[11px] text-gray-400 line-through">
                            {item.product_variation.price} {t("currency")}
                          </span>
                        )}
                      </div>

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
                              item.quantity >=
                              item.product_variation.stock_quantity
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
          ) : (
            <div className="flex flex-col items-center justify-center h-full py-16 gap-3">
              <ShoppingCart size={40} className="text-gray-200" />
              <p className="text-[13px] text-gray-400">
                {locale === "ar" ? "عربتك فارغة" : "Your cart is empty"}
              </p>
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
              <span className="text-[13px] font-semibold text-gray-800">
                {subtotal} {t("currency")}
              </span>
            </div>

            {/* Buttons */}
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
                {locale === "ar" ? "الدفع" : "Checkout"}
              </Link>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
