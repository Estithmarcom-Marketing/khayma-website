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
  ShoppingCart,
  Store,
  Tent,
  TicketCheck,
  User,
} from "lucide-react";
import SearchInput from "./search-input";
import WebsiteSideBar from "./side-bar";
import dynamic from "next/dynamic";
import useAxios from "@/hooks/use-axios";
import { useCartStore } from "@/store/cart";
import { useState } from "react";
import Cart from "./cart";
import { useCurrentUser } from "@/lib/queries/useCurrentUser";
import { useUserCart } from "@/lib/queries/useUserCart";
import { useUserFavorites } from "@/lib/queries/useUserFavorite";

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
  const zustandCartItems = useCartStore((state) => state.items);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const { data: user } = useCurrentUser();
  const { data: cart, isFetching: isFetchingCart } = useUserCart();
  const { data: favorites } = useUserFavorites();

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
                {(favorites?.length ?? 0) > 0 && (
                  <span className="absolute -top-2 -end-2 text-[10px] min-w-4.5 h-4.5 flex justify-center items-center bg-(--main-color) rounded-full text-white">
                    {favorites!.length}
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
      <Cart
        cartItems={cartItems}
        cartLength={cartLength}
        setIsCartOpen={setIsCartOpen}
        isCartOpen={isCartOpen}
        isFetchingCart={isFetchingCart}
      />
    </>
  );
}
