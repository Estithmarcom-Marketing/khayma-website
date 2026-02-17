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
  LogOut,
  Package,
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logout } from "@/lib/apis/authClient";
import { queryKeys } from "@/lib/queries/queryKeys";
import { toast } from "sonner";
import Cookies from "js-cookie";
import NotificationMenu from "./notification-menu";
import { useUserNotifications } from "@/lib/queries/useUserNotifications";
import truncateText from "@/helper/truncate-text";
import { FavoriteType } from "@/lib/types/favourite";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import no_user from "@/assets/user.png";
import { Separator } from "@/components/ui/separator";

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
  const queryClient = useQueryClient();
  const zustandCartItems = useCartStore((state) => state.items);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [sticky, setSticky] = useState<boolean>(false);
  const { data: user } = useCurrentUser();
  const { data: cart } = useUserCart();
  const { data: favoritesData } = useUserFavorites();
  const { data: notifications } = useUserNotifications();

  const favorites: FavoriteType[] = favoritesData?.favourites ?? [];

  const cartItems = user && cart ? cart : zustandCartItems;
  const cartLength = cartItems.length;

  const logoutMutation = useMutation({
    mutationFn: () => logout(Axios),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: queryKeys.currentUser });
      window.location.reload();
      Cookies.remove("access_token");
    },
    onError: () => {
      toast.error(t("error"));
    },
  });

  const handleLogout = () => {
    logoutMutation.mutate();
  };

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
      url: "/tent-customization",
      icon: Tent,
    },
    {
      title: t("sidebar.privacy"),
      url: "/privacy-policy",
      icon: EyeOff,
    },
    {
      title: t("sidebar.terms"),
      url: "/terms-of-use",
      icon: TicketCheck,
    },
    {
      title: t("sidebar.help"),
      url: "/help",
      icon: BadgeInfo,
    },
  ];

  return (
    <>
      <nav
        className={`bg-white relative py-1 z-30 border-b ${sticky ? "sticky top-0" : ""}`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center py-2 flex-wrap gap-x-5 justify-between min-h-16">
            <div className="sm:hidden w-fit">
              <WebsiteSideBar
                handleLogout={handleLogout}
                navigation={navigation}
              />
            </div>
            <Link
              href={`/`}
              className="logoDisplay relative w-30 h-12.5 items-center"
            >
              <Image
                src={logoImg.src}
                alt="alkimah logo"
                fill
                className="object-contain"
              />
            </Link>

            <div className="flex-1 my-2 search-wrapper min-w-75 order-3 lg:order-0 basis-full lg:basis-auto">
              <SearchInput setSticky={setSticky} />
            </div>

            <div className="flex min-h-12.5 items-center gap-3">
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger
                    className="cursor-pointer hidden sm:block"
                    asChild
                  >
                    {user.image ? (
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={user.image as any} alt={user.name} />
                        <AvatarFallback>
                          <AvatarImage
                            src={no_user.src as any}
                            alt={
                              locale === "ar" ? "بدون صورة" : "without image"
                            }
                          />
                        </AvatarFallback>
                      </Avatar>
                    ) : (
                      <div className="relative rounded-full overflow-hidden w-8 h-8">
                        <Image
                          src={no_user.src as any}
                          alt={locale === "ar" ? "بدون صورة" : "without image"}
                          fill
                        />
                      </div>
                    )}
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align={locale === "ar" ? "end" : "start"}
                    className="w-48 mt-2"
                  >
                    <p dir={locale === "ar" ? "rtl" : "ltr"}>
                      <button className="text-[#666] px-2 font-bold text-[12px] gap-2 items-center">
                        {t("welcome") + `, ${truncateText(user.name, 10)}`}
                      </button>
                    </p>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      dir={locale === "ar" ? "rtl" : "ltr"}
                      asChild
                    >
                      <Link
                        href="/account"
                        className="cursor-pointer text-[12px] flex items-center gap-2"
                      >
                        <User size={16} />
                        <span>{t("myAccount") || "My Account"}</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      dir={locale === "ar" ? "rtl" : "ltr"}
                      asChild
                    >
                      <Link
                        href="/orders"
                        className="cursor-pointer text-[12px] flex items-center gap-2"
                      >
                        <Package size={16} />
                        <span>{t("myOrders") || "My Orders"}</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      dir={locale === "ar" ? "rtl" : "ltr"}
                      onClick={handleLogout}
                      className="cursor-pointer text-[12px] flex items-center gap-2 text-red-600 focus:text-red-600"
                    >
                      <LogOut
                        className={`${locale === "en" ? "rotate-180" : ""}`}
                        color="#ee4e56"
                        size={16}
                      />
                      <span>{t("logout") || "Logout"}</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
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
                href={`/wishlist`}
              >
                <Heart size={18} />
                {(favoritesData?.meta.total ?? 0) > 0 && (
                  <span className="absolute -top-2 -start-2 text-[10px] min-w-4.5 h-4.5 flex justify-center items-center bg-(--main-color) rounded-full text-white">
                    {favoritesData!.meta.total > 9
                      ? "+9"
                      : favoritesData!.meta.total}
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
                  <span className="absolute -top-2 -start-2 text-[10px] min-w-4.5 h-4.5 flex justify-center items-center bg-(--main-color) rounded-full text-white">
                    {cartLength}
                  </span>
                )}
                <ShoppingCart size={18} />
              </button>

              {user && <span className="text-[#666] text-sm">|</span>}

              {user && <NotificationMenu notificationsData={notifications} />}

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
      />
    </>
  );
}
