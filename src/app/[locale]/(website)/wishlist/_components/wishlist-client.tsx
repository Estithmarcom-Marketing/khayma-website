"use client";

import Spinner from "@/components/spinner";
import { RenderElementLocale } from "@/helper/render-element-locale";
import truncateText from "@/helper/truncate-text";
import image_placeholder from "@/assets/image_placeholder.jpg";
import { getTranslator } from "@/lib/i18n";
import { useLocale } from "@/hooks/use-locale";
import { Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import SpecialBreadCrumb from "@/components/bread-crumb-component";
import SpecialHeader from "@/components/special-header";
import { useUserFavorites } from "@/lib/queries/useUserFavorite";
import { toast } from "sonner";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { removeFavouriteItem } from "@/lib/apis/favourite";
import useAxios from "@/hooks/use-axios";
import { queryKeys } from "@/lib/queries/queryKeys";
import { useCurrentUser } from "@/lib/queries/useCurrentUser";
import { FavoriteType } from "@/lib/types/favourite";
import { useState } from "react";

export default function WishlistClient() {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const { data: favoritesData, isLoading: isFavoriteLoading } =
    useUserFavorites();
  const { isLoading: isUserLoading } = useCurrentUser();
  const queryClient = useQueryClient();
  const Axios = useAxios();

  const favorites: FavoriteType[] = favoritesData?.favourites ?? [];

  const [removingItemId, setRemovingItemId] = useState<number | null>(null);

  const removeFavoriteMutation = useMutation({
    mutationFn: (id: number) => removeFavouriteItem(Axios, id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.favorites() });
      toast.success(t("product.removeFromFavSuccessfully"));
      setRemovingItemId(null);
    },
    onError: () => {
      toast.error(t("error"));
      setRemovingItemId(null);
    },
  });

  function handleFavorite(productId: number) {
    setRemovingItemId(productId);
    removeFavoriteMutation.mutate(productId);
  }

  if (isUserLoading || isFavoriteLoading) {
    return (
      <div className="pt-5">
        <div className="mb-6">
          <div className="h-8 w-48 mb-5 bg-gray-200 rounded animate-pulse"></div>
          <div className="h-8 w-48 bg-gray-200 rounded animate-pulse"></div>
          <div className="h-4 w-24 bg-gray-200 rounded animate-pulse mt-2"></div>
        </div>

        <div className="grid grid-cols-1 gap-6">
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
        </div>
      </div>
    );
  }

  return (
    <div>
      <SpecialBreadCrumb locale={locale} />
      <div className="mb-6">
        <SpecialHeader size="large" title={t("wishlist.title")} />
        {favorites && favorites.length > 0 && (
          <p className="text-sm text-gray-500 mt-1">
            {favorites.length}{" "}
            {favorites.length === 1 ? t("cart.item") : t("cart.items")}
          </p>
        )}
      </div>

      {favorites && favorites.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="flex flex-col gap-4">
              {favorites.map((item) => {
                return (
                  <div
                    className="border rounded-lg p-4 bg-white shadow-sm"
                    key={item.id}
                  >
                    <div className="flex justify-between">
                      <div className="flex flex-col sm:flex-row gap-4">
                        <Link
                          className="w-24 h-24 shrink-0"
                          href={`/product-details/${RenderElementLocale("slug", locale, item.product)}`}
                        >
                          <Image
                            src={
                              item.product.images?.[0]?.url || image_placeholder
                            }
                            alt={
                              RenderElementLocale(
                                "name",
                                locale,
                                item.product,
                              ) || "image placeholder"
                            }
                            width={96}
                            height={96}
                            className="rounded-md aspect-square object-cover w-full h-full"
                          />
                        </Link>

                        <div className="flex-1">
                          <Link
                            href={`/product-details/${RenderElementLocale("slug", locale, item.product)}`}
                            className="text-sm font-semibold text-gray-800 hover:text-(--main-color) transition-colors"
                          >
                            {truncateText(
                              RenderElementLocale("name", locale, item.product),
                              80,
                            )}
                          </Link>
                          <p className="text-xs mt-2 text-gray-600">
                            {truncateText(
                              RenderElementLocale(
                                "description",
                                locale,
                                item.product,
                              ),
                              300,
                            )}
                          </p>
                        </div>
                      </div>
                      <div>
                        <button
                          onClick={() => handleFavorite(item.product.id)}
                          disabled={removingItemId === item.product.id}
                          className={`relative p-2 px-3 w-14 h-14 disabled:cursor-not-allowed disabled:opacity-50 flex justify-center gap-3 items-center rounded-md cursor-pointer border transition-colors bg-red-50 border-red-500 text-red-600`}
                        >
                          {removingItemId === item.product.id ? (
                            <Spinner />
                          ) : (
                            <div className="relative">
                              <Heart
                                size={30}
                                className="fill-red-500 text-red-500"
                                strokeWidth={2}
                              />
                            </div>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center">
            <Heart size={48} className="text-gray-300" />
          </div>
          <h2 className="text-xl font-semibold text-gray-800">
            {t("wishlist.empty")}
          </h2>
          <p className="text-sm text-gray-500 text-center max-w-md">
            {t("wishlist.emptyDescription")}
          </p>
          <Link
            href="/shop"
            className="mt-4 px-6 py-3 text-sm font-semibold text-white bg-(--main-color) rounded-lg hover:opacity-90 transition-opacity"
          >
            {t("wishlist.button")}
          </Link>
        </div>
      )}
    </div>
  );
}
