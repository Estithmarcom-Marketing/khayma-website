"use client";

import Image from "next/image";
import { Heart, Star, Package } from "lucide-react";
import { useLocale } from "@/hooks/use-locale";
import { getTranslator } from "@/lib/i18n";
import { ProductType } from "@/lib/types/product";
import { RenderElementLocale } from "@/helper/render-element-locale";
import image_placeholder from "@/assets/image_placeholder.jpg";
import { useMemo, useState } from "react";
import Link from "next/link";
import { ColorType } from "@/lib/types/color";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addFavouriteItem, removeFavouriteItem } from "@/lib/apis/favourite";
import useAxios from "@/hooks/use-axios";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { queryKeys } from "@/lib/queries/queryKeys";
import { useUserFavorites } from "@/lib/queries/useUserFavorite";
import { Button } from "./ui/button";
import SelectVariationDialog from "./select-variation-dialog";
import Spinner from "./spinner";

export default function SingleProduct({ product }: { product?: ProductType }) {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const hasTwoImages: boolean = !!product?.images[1];
  const Axios = useAxios();
  const queryClient = useQueryClient();
  const router = useRouter();
  const { data: favorites } = useUserFavorites();
  const [isVariationDialogOpen, setIsVariationDialogOpen] = useState(false);

  const isFavorite = useMemo(() => {
    if (!favorites) return false;
    const favoriteIds = new Set(favorites.map((fav) => fav.product.id));
    return favoriteIds.has(product?.id as any);
  }, [favorites, product?.id]);

  const uniqueColors: ColorType[] = useMemo(() => {
    if (!product?.variations) return [];
    const colorMap = new Map();
    product.variations.forEach((variation) => {
      if (variation.is_active && !colorMap.has(variation.color.id)) {
        colorMap.set(variation.color.id, variation.color);
      }
    });
    return Array.from(colorMap.values());
  }, [product?.variations]);

  const availableSizes = useMemo(() => {
    if (!product?.variations) return [];
    const sizeMap = new Map();
    product.variations.forEach((variation) => {
      if (variation.is_active && !sizeMap.has(variation.size.id)) {
        sizeMap.set(variation.size.id, variation.size);
      }
    });
    return Array.from(sizeMap.values());
  }, [product?.variations]);

  const discountPercentage = useMemo(() => {
    if (!product?.offer || !product?.price) return 0;
    return Math.round((product.offer / product.price) * 100);
  }, [product?.offer, product?.price]);

  const hasStock = useMemo(() => {
    return product?.variations?.some(
      (v) => v.is_active && v.stock_quantity > 0,
    );
  }, [product?.variations]);

  const finalPrice = (product?.price || 0) - (product?.offer || 0);

  const {
    data: favourites,
    isLoading: isLoadingFavourites,
    isFetching: isFetchingFavourites,
  } = useUserFavorites();

  const addFavoriteMutation = useMutation({
    mutationFn: (id: number) => addFavouriteItem(Axios, id),
    onSuccess: () => {
      toast.success(t("product.addToFavSuccessfully"));
      queryClient.invalidateQueries({ queryKey: queryKeys.favorites() });
    },
    onError: () => {
      toast.error(t("error"));
    },
  });

  const removeFavoriteMutation = useMutation({
    mutationFn: (id: number) => removeFavouriteItem(Axios, id),
    onSuccess: () => {
      toast.success(t("product.removeFromFavSuccessfully"));
      queryClient.invalidateQueries({ queryKey: queryKeys.favorites() });
    },
    onError: () => {
      toast.error(t("error"));
    },
  });

  function handleFavorite(id: number) {
    if (!favourites) {
      return router.push(`/login?redirect=/shop`);
    }
    if (isFavorite) {
      removeFavoriteMutation.mutate(id);
    } else {
      addFavoriteMutation.mutate(id);
    }
  }

  const handleAddToCartClick = () => {
    if (!product) return;
    setIsVariationDialogOpen(true);
  };

  if (!product) return null;

  return (
    <>
      <div className="group relative overflow-hidden rounded-2xl bg-white border border-gray-100 hover:border-gray-200 transition-all duration-500 hover:shadow-2xl hover:shadow-gray-200/50">
        {/* Image Container with Overlay Effects */}
        <Link
          href={`/product-details/${RenderElementLocale("slug", locale, product)}`}
          className="block relative aspect-square overflow-hidden bg-linear-to-br from-gray-50 to-gray-100"
        >
          {hasTwoImages && (
            <Image
              fill
              src={product?.images[1]?.url || image_placeholder}
              alt={product?.images[1]?.name || "no image"}
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          )}

          <Image
            fill
            src={product?.images[0]?.url || image_placeholder}
            alt={product?.images[0]?.name || "no image"}
            className={`object-cover ${hasTwoImages ? "group-hover:opacity-0" : ""} duration-700 group-hover:scale-110`}
            loading={product?.images[0]?.url ? "lazy" : "eager"}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Gradient Overlay on Hover */}
          <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Discount Badge */}
          {discountPercentage > 0 && hasStock && (
            <div className="absolute top-4 end-4 z-10">
              <div className="relative">
                <div className="relative bg-(--main-color) text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                  -{discountPercentage}%
                </div>
              </div>
            </div>
          )}

          {/* Out of Stock Badge */}
          {!hasStock && (
            <div className="absolute top-4 end-4 z-10">
              <div className="bg-(--main-color) text-white text-[10px] font-bold px-3 py-1.5 rounded-full">
                {t("product.outofstock")}
              </div>
            </div>
          )}
        </Link>

        {/* Wishlist Button */}
        <button
          className="absolute cursor-pointer top-4 start-4 z-10 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-(--main-light-color) hover:scale-110 group/heart"
          aria-label={t("product.addToWishlist")}
          onClick={() => handleFavorite(product?.id)}
          disabled={
            removeFavoriteMutation.isPending ||
            addFavoriteMutation.isPending ||
            isLoadingFavourites ||
            isFetchingFavourites
          }
        >
          {(addFavoriteMutation.isPending || removeFavoriteMutation.isPending || isFetchingFavourites) ? (
            <Spinner />
          ) : (
            <Heart
              size={18}
              className={`text-gray-600 group-hover/heart:text-(--main-color) transition-colors duration-300 ${isFavorite ? "fill-red-500 text-red-500!" : ""}`}
            />
          )}
        </button>

        <div className="p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-medium px-2.5 py-1 bg-linear-to-r from-gray-100 to-gray-50 text-gray-700 rounded-full border border-gray-200">
              <Package size={10} />
              {RenderElementLocale("name", locale, product?.category)}
            </span>

            <div className="flex items-center gap-1">
              <Star size={12} className="fill-amber-400 text-amber-400" />
              <span className="text-xs font-semibold text-gray-700">
                {product?.rating.average.toFixed(1)}
              </span>
              <span className="text-[10px] text-gray-500">
                ({product?.rating.count})
              </span>
            </div>
          </div>

          {/* Product Name */}
          <h3 className="text-sm font-bold text-gray-900 line-clamp-2 leading-tight">
            {RenderElementLocale("name", locale, product)}
          </h3>

          {/* Price Section */}
          <div className="flex items-baseline gap-2">
            <p className="text-2xl font-bold text-(--main-color) bg-clip-text">
              {finalPrice} {t("currency")}
            </p>
            {product?.offer && product.offer > 0 && (
              <span className="text-xs text-gray-400 line-through">
                {product?.price} {t("currency")}
              </span>
            )}
          </div>

          {/* Color Variations */}
          {uniqueColors.length > 0 && (
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-gray-600">
                  {t("filters.colors")}:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {uniqueColors.slice(0, 5).map((color) => (
                    <div
                      key={color.id}
                      className="relative w-6 h-6 rounded-full border-2 border-gray-200 shadow-sm"
                      style={{
                        backgroundColor: color.code,
                      }}
                      title={RenderElementLocale("name", locale, color)}
                      aria-label={RenderElementLocale("name", locale, color)}
                    />
                  ))}
                  {uniqueColors.length > 5 && (
                    <div className="w-6 h-6 rounded-full bg-gray-100 border-2 border-gray-200 flex items-center justify-center">
                      <span className="text-[8px] font-medium text-gray-600">
                        +{uniqueColors.length - 5}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Size Variations */}
          {availableSizes.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs font-medium text-gray-600">
                {t("filters.sizes")}:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {availableSizes.slice(0, 6).map((size) => (
                  <div
                    key={size.id}
                    className="px-2 py-1 text-[10px] font-medium bg-gray-50 text-gray-700 rounded border border-gray-200 hover:bg-gray-100 transition-colors duration-200"
                  >
                    {RenderElementLocale("name", locale, size)}
                  </div>
                ))}
                {availableSizes.length > 6 && (
                  <div className="px-2 py-1 text-[10px] font-medium bg-gray-100 text-gray-600 rounded border border-gray-200">
                    +{availableSizes.length - 6}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Action Button */}
          <Button
            onClick={handleAddToCartClick}
            disabled={!hasStock}
            className="w-full h-12 disabled:cursor-not-allowed"
          >
            {hasStock ? t("product.addToCart") : t("product.outofstock")}
          </Button>
        </div>
      </div>

      <SelectVariationDialog
        product={product}
        open={isVariationDialogOpen}
        onOpenChange={setIsVariationDialogOpen}
      />
    </>
  );
}
