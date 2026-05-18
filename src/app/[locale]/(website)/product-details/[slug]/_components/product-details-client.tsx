"use client";

import { ProductType } from "@/lib/types/product";
import Image from "next/image";
import { useState, useMemo, useEffect } from "react";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/css/image-gallery.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import { RenderElementLocale } from "@/helper/render-element-locale";
import { useLocale } from "@/hooks/use-locale";
import { getTranslator } from "@/lib/i18n";
import PaymentMethods from "@/components/payment-methods";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import useAxios from "@/hooks/use-axios";
import {
  getProductVariation,
  getRelatedProducts,
  getSingleProductClient,
} from "@/lib/apis/productsClient";
import ProductDetailsSkeleton from "./product-details-skeleton";
import {
  Heart,
  ShoppingCart,
  Minus,
  Plus,
  Bell,
  BellRing,
  Share2,
} from "lucide-react";
import SimilarProducts from "./similar-products";
import Reviews from "./reviews";
import { getRatingStatistics, getReviews } from "@/lib/apis/reviewsClient";
import { toast } from "sonner";
import { addFavouriteItem, removeFavouriteItem } from "@/lib/apis/favourite";
import Spinner from "@/components/spinner";
import { useRouter } from "next/navigation";
import { useCartOperations } from "@/hooks/use-cart-operations";
import { useCartStore } from "@/store/cart";
import image_placeholder from "@/assets/image_placeholder.jpg";
import {
  addProductReminder,
  removeProductReminder,
} from "@/lib/apis/product_reminder";
import { useUserFavorites } from "@/lib/queries/useUserFavorite";
import { useProductReminders } from "@/lib/queries/useUserReminder";
import { queryKeys } from "@/lib/queries/queryKeys";
import CurrencySVG from "@/components/currencySVG";
import SpecialHeader from "@/components/special-header";
import truncateText from "@/helper/truncate-text";
import { ReviewType } from "@/lib/types/review";
import { Button } from "@/components/ui/button";

export default function ProductDetailsClient({
  product: initialProduct,
}: {
  product: ProductType;
}) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [selectedVariationId, setSelectedVariationId] = useState<number>(0);
  const [allReviews, setAllReviews] = useState<ReviewType[]>([]);
  const [reviewsPagination, setReviewsPagination] = useState<any>(null);

  const locale = useLocale();
  const Axios = useAxios();
  const { t } = getTranslator(locale);
  const queryClient = useQueryClient();
  const router = useRouter();

  const cartItems = useCartStore((state) => state.items);

  const {
    user,
    cart,
    addToCart,
    incrementQuantity,
    decrementQuantity,
    isAddingToCart,
    isUpdatingCart,
    isDeletingFromCart,
  } = useCartOperations(t);

  const productSlug = RenderElementLocale("slug", locale, initialProduct);
  const { data: product = initialProduct } = useQuery({
    queryKey: ["product", productSlug],
    queryFn: () => getSingleProductClient(Axios, productSlug),
    initialData: initialProduct,
  });

  const { data: variations, isLoading: isLoadingVariations } = useQuery({
    queryKey: ["variations", product.id],
    queryFn: () => getProductVariation(Axios, product.id),
  });

  const { data: reviewsData } = useQuery({
    queryKey: ["reviews", product.id],
    queryFn: () => getReviews(Axios, product.id),
  });

  const { data: ratingStatistics } = useQuery({
    queryKey: ["rating-statistics", product.id],
    queryFn: () => getRatingStatistics(Axios, product.id),
  });

  const { data: relatedProducts } = useQuery({
    queryKey: ["related", product.id],
    queryFn: () => getRelatedProducts(Axios, product.id),
  });

  useEffect(() => {
    if (reviewsData) {
      setAllReviews(reviewsData.reviews || []);
      setReviewsPagination(reviewsData.links);
    }
  }, [reviewsData]);

  const handleLoadMoreReviews = async (url: string) => {
    try {
      const response = await Axios.get(url);
      const newReviews = response.data.data.reviews || [];
      const newPagination = response.data.data.links;

      setAllReviews((prev) => [...prev, ...newReviews]);
      setReviewsPagination(newPagination);
    } catch (error) {
      toast.error(t("error"));
      console.error("Error loading more reviews:", error);
    }
  };

  const addFavoriteMutation = useMutation({
    mutationFn: (id: number) => addFavouriteItem(Axios, id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.favorites() });
      await queryClient.invalidateQueries({
        queryKey: ["product", productSlug],
      });
      toast.success(t("product.addToFavSuccessfully"));
    },
    onError: () => {
      toast.error(t("error"));
    },
  });

  const removeFavoriteMutation = useMutation({
    mutationFn: (id: number) => removeFavouriteItem(Axios, id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.favorites() });
      await queryClient.invalidateQueries({
        queryKey: ["product", productSlug],
      });
      toast.success(t("product.removeFromFavSuccessfully"));
    },
    onError: () => {
      toast.error(t("error"));
    },
  });

  const addReminderMutation = useMutation({
    mutationFn: (variationId: number) => addProductReminder(Axios, variationId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["variations", product.id],
      });
      toast.success(t("product.reminderAdded"));
    },
    onError: () => {
      toast.error(t("error"));
    },
  });

  const removeReminderMutation = useMutation({
    mutationFn: (variationId: number) =>
      removeProductReminder(Axios, variationId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["variations", product.id],
      });
      toast.success(t("product.reminderRemoved"));
    },
    onError: () => {
      toast.error(t("error"));
    },
  });

  function handleFavorite(id: number) {
    if (!user) {
      return router.push(
        `/login?redirect=/product-details/${RenderElementLocale("slug", locale, product)}`,
      );
    }
    if (product.is_favourite) {
      removeFavoriteMutation.mutate(id);
    } else {
      addFavoriteMutation.mutate(id);
    }
  }

  function handleNotifyMe() {
    if (!selectedVariationId) return;
    if (!user) {
      return router.push(
        `/login?redirect=/product-details/${RenderElementLocale("slug", locale, product)}`,
      );
    }
    if (!selectedVariation?.is_in_reminder) {
      addReminderMutation.mutate(selectedVariationId);
    } else {
      removeReminderMutation.mutate(selectedVariationId);
    }
  }

  const selectedVariation = useMemo(() => {
    return variations?.find((v) => v.id === selectedVariationId);
  }, [variations, selectedVariationId]);

  const cartQuantity = useMemo(() => {
    if (!selectedVariationId) return 0;

    if (user && cart) {
      const cartItem = cart.find(
        (item: any) => item.product_variation?.id === selectedVariationId,
      );
      return cartItem?.quantity ?? 0;
    } else {
      return cartItems.find((i) => i.id === selectedVariationId)?.quantity ?? 0;
    }
  }, [cartItems, selectedVariationId, user, cart]);

  const availableColors = useMemo(() => {
    const colorMap = new Map();
    variations?.forEach((variation) => {
      if (variation.color && !colorMap.has(variation.color.id)) {
        colorMap.set(variation.color.id, variation.color);
      }
    });
    return Array.from(colorMap.values());
  }, [variations]);

  const availableSizes = useMemo(() => {
    const sizeMap = new Map();
    variations?.forEach((variation) => {
      if (variation.size && !sizeMap.has(variation.size.id)) {
        sizeMap.set(variation.size.id, variation.size);
      }
    });
    return Array.from(sizeMap.values());
  }, [variations]);

  useEffect(() => {
    if (variations && variations.length > 0 && selectedVariationId === 0) {
      setSelectedVariationId(variations[0].id);
    }
  }, [variations, selectedVariationId]);

  const isColorAvailable = (colorId: number) => {
    if (!selectedVariation) return false;
    return variations?.some(
      (v) =>
        v.color.id === colorId &&
        v.size.id === selectedVariation.size.id &&
        v.is_active,
    );
  };

  const handleColorSelect = (colorId: number) => {
    if (!selectedVariation) return;

    const newVariation = variations?.find(
      (v) =>
        v.color.id === colorId &&
        v.size.id === selectedVariation.size.id &&
        v.is_active,
    );

    if (newVariation) {
      setSelectedVariationId(newVariation.id);
    }
  };

  const handleSizeSelect = (sizeId: number) => {
    const newVariation = variations?.find(
      (v) => v.size.id === sizeId && v.is_active,
    );

    if (newVariation) {
      setSelectedVariationId(newVariation.id);
    }
  };

  const handleAddToCart = () => {
    if (!selectedVariation) return;

    addToCart(
      {
        id: selectedVariation.id,
        quantity: 1,
        product: {
          name_ar: product.name_ar,
          name_en: product.name_en,
          slug_ar: product.slug_ar,
          slug_en: product.slug_en,
          images: product.images,
        },
        product_variation: selectedVariation,
      },
      t("cart.successfully"),
    );
  };

  const handleIncrement = () => {
    if (!selectedVariation) return;
    if (cartQuantity >= selectedVariation.stock_quantity) return;

    incrementQuantity(
      {
        id: selectedVariation.id,
        quantity: cartQuantity,
        product: {
          name_ar: product.name_ar,
          name_en: product.name_en,
          slug_ar: product.slug_ar,
          slug_en: product.slug_en,
          images: product.images,
        },
        product_variation: selectedVariation,
      },
      t("cart.quantityUpdated"),
    );
  };

  const handleDecrement = () => {
    if (!selectedVariation) return;

    decrementQuantity(
      {
        id: selectedVariation.id,
        quantity: cartQuantity,
        product: {
          name_ar: product.name_ar,
          name_en: product.name_en,
          slug_ar: product.slug_ar,
          slug_en: product.slug_en,
          images: product.images,
        },
        product_variation: selectedVariation,
      },
      t("cart.quantityUpdated"),
      t("cart.itemRemoved"),
    );
  };

  const isOutOfStock =
    !selectedVariation ||
    selectedVariation.stock_quantity === 0 ||
    !selectedVariation.is_active;

  const galleryImages = product.images.map((img) => ({
    original: img.url,
    thumbnail: img.url,
  }));

  async function handleShare() {
    const productName = RenderElementLocale("name", locale, product);
    const shareData = {
      title: productName,
      url: window.location.href,
    };

    try {
      if (navigator.share && navigator.canShare(shareData)) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        toast.success(t("product.linkCopied"));
      }
    } catch (error) {
      if ((error as Error).name !== "AbortError") {
        toast.error(t("error"));
      }
    }
  }

  const isCartLoading = isAddingToCart || isUpdatingCart || isDeletingFromCart;
  const isReminderLoading =
    addReminderMutation.isPending || removeReminderMutation.isPending;

  const productRichDescription = RenderElementLocale(
    "description",
    locale,
    product,
  );

  const cleanContent = productRichDescription
    .replace(/&nbsp;/g, " ")
    .replace(/\u00A0/g, " ");

  return (
    <div className="space-y-10">
      {isLoadingVariations ? (
        <ProductDetailsSkeleton />
      ) : (
        <div className="mt-10 flex flex-col lg:flex-row gap-10">
          <div>
            <div
              className={`mb-4 relative aspect-square w-full lg:w-100 ${product.images.length > 0 ? "cursor-pointer" : ""} flex justify-center overflow-hidden rounded-md`}
              onClick={() =>
                product.images.length > 0 && setIsLightboxOpen(true)
              }
            >
              <Image
                src={product.images[selectedImage]?.url || image_placeholder}
                alt={product.images[selectedImage]?.name || "product_image"}
                className={`${product.images.length > 0 ? "hover:scale-105 transition-transform duration-300" : ""} aspect-square object-cover`}
                fill
              />
            </div>

            <Swiper
              slidesPerView="auto"
              freeMode={true}
              modules={[FreeMode]}
              className="thumbnail-swiper max-w-100 select-none"
            >
              {product.images.map((img, index) => (
                <SwiperSlide
                  key={index}
                  className={`w-full aspect-square cursor-pointer max-w-30 overflow-hidden border-2 transition-all ${
                    selectedImage === index
                      ? "border-(--main-color) opacity-100"
                      : "border-gray-300 opacity-60 hover:opacity-100"
                  }`}
                  onClick={() => setSelectedImage(index)}
                >
                  <Image
                    src={img.url}
                    alt={img.name}
                    className="aspect-square object-cover w-full h-full"
                    fill
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          <div className="flex-1">
            {isOutOfStock && (
              <div>
                <span className="inline-block text-red-600 text-[12px] font-semibold">
                  {t("product.outofstock")}
                </span>
              </div>
            )}
            <div className="flex gap-5 flex-col-reverse sm:flex-row  lg:flex-row justify-between">
              <div>
                <h1 className="text-3xl duration-300 sm:text-4xl font-bold">
                  {RenderElementLocale("name", locale, product)}
                </h1>
                {/* <p className="py-4 text-sm text-[#666]">
                  {truncateText(
                    RenderElementLocale("description", locale, product),
                    250,
                  )}
                </p> */}
              </div>
              <div className="flex gap-2 mt-4 sm:mt-0">
                <Button
                  variant="outline"
                  onClick={() => handleFavorite(product.id)}
                  aria-label={locale === "ar" ? "المفضلة" : "favorite"}
                  disabled={
                    removeFavoriteMutation.isPending ||
                    addFavoriteMutation.isPending
                  }
                  className={`p-3 ${
                    product.is_favourite ? "text-red-600" : ""
                  }`}
                >
                  {removeFavoriteMutation.isPending ||
                  addFavoriteMutation.isPending ? (
                    <Spinner />
                  ) : (
                    <>
                      <div className="relative">
                        <Heart
                          size={30}
                          className={
                            product.is_favourite
                              ? "fill-red-500 text-red-500"
                              : "text-gray-600"
                          }
                          strokeWidth={2}
                        />
                      </div>
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  onClick={handleShare}
                  aria-label={locale === "ar" ? "مشاركة" : "share"}
                  className={`p-3`}
                >
                  <Share2 className="text-gray-600" size={30} />
                </Button>
              </div>
            </div>

            {/* Price */}
            {selectedVariation && (
              <div className="py-1">
                <div className="flex items-center gap-3">
                  {selectedVariation.offer ? (
                    <>
                      <span className="text-2xl font-bold text-(--main-color) flex gap-1 items-end">
                        <span>
                          {selectedVariation.price - selectedVariation.offer}
                        </span>{" "}
                        <CurrencySVG size={24} color="main" />
                      </span>
                      <span className="text-lg text-black line-through flex gap-1 items-center">
                        <span>{selectedVariation.price}</span>{" "}
                        <CurrencySVG size={16} color="black" />
                      </span>
                    </>
                  ) : (
                    <span className="text-2xl font-bold text-(--main-color) flex gap-1 items-end">
                      <span>{selectedVariation.price}</span>{" "}
                      <CurrencySVG size={24} color="main" />
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Sizes */}
            <div className="py-2">
              <h4 className="text-sm text-[#666] mb-2">{t("product.sizes")}</h4>
              <ul className="flex flex-wrap gap-2">
                {availableSizes.map((size) => {
                  const isSelected = selectedVariation?.size.id === size.id;
                  const sizeLabel = RenderElementLocale("name", locale, size);
                  const isTruncated = sizeLabel?.length > 20;

                  return (
                    <li key={size.id} className="relative group">
                      <button
                        onClick={() => handleSizeSelect(size.id)}
                        className={`p-1 px-3 border rounded-sm text-[12px] transition-all cursor-pointer max-w-[115px] ${
                          isSelected
                            ? "border-gray-900 bg-gray-900 text-white"
                            : "border-gray-300 text-[#666] hover:border-gray-900"
                        }`}
                      >
                        <span className="block truncate">
                          {isTruncated
                            ? `${sizeLabel.slice(0, 20)}…`
                            : sizeLabel}
                        </span>
                      </button>

                      {/* Tooltip */}
                      {isTruncated && (
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-[11px] rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                          {sizeLabel}
                          <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900" />
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Colors */}
            <div className="py-2">
              <h4 className="text-sm mb-2 text-[#666]">
                {t("product.colors")}
              </h4>
              <ul className="flex flex-wrap gap-4">
                {availableColors.map((color) => {
                  const isAvailable = isColorAvailable(color.id);
                  const isSelected = selectedVariation?.color.id === color.id;

                  return (
                    <li key={color.id}>
                      <button
                        onClick={() => handleColorSelect(color.id)}
                        aria-label={RenderElementLocale("name", locale, color)}
                        disabled={!isAvailable}
                        className={`w-8 h-8 rounded-full border-2 transition-all ${
                          isSelected
                            ? "border-gray-900 ring-2 ring-gray-400 ring-offset-2"
                            : isAvailable
                              ? "border-gray-200 hover:border-gray-400 cursor-pointer"
                              : "border-gray-200 opacity-50 cursor-not-allowed"
                        }`}
                        style={{ backgroundColor: color.code }}
                        title={RenderElementLocale("name", locale, color)}
                      >
                        {isSelected && (
                          <svg
                            className="w-4 h-4 text-white mx-auto drop-shadow-lg"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="3"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path d="M5 13l4 4L19 7"></path>
                          </svg>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="md:max-w-150 space-y-4">
              {isOutOfStock ? (
                <button
                  onClick={handleNotifyMe}
                  disabled={isReminderLoading}
                  className={`p-2 w-full border h-12 text-xl font-bold flex justify-center gap-2 items-center rounded-md cursor-pointer duration-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                    selectedVariation?.is_in_reminder
                      ? "bg-green-600 border-green-700 text-white hover:bg-green-700"
                      : "bg-gray-600 border-gray-700 text-white hover:bg-gray-700"
                  }`}
                >
                  {isReminderLoading ? (
                    <Spinner />
                  ) : (
                    <>
                      {selectedVariation?.is_in_reminder ? (
                        <BellRing
                          size={20}
                          className={
                            selectedVariation?.is_in_reminder
                              ? "fill-white"
                              : ""
                          }
                        />
                      ) : (
                        <Bell
                          size={20}
                          className={
                            selectedVariation?.is_in_reminder
                              ? "fill-white"
                              : ""
                          }
                        />
                      )}
                      <p>
                        {selectedVariation?.is_in_reminder
                          ? t("product.reminderSet")
                          : t("product.notifyme")}
                      </p>
                    </>
                  )}
                </button>
              ) : cartQuantity > 0 ? (
                <div className="flex items-center w-full h-12 border border-(--main-hover-color) rounded-md overflow-hidden">
                  <button
                    onClick={handleDecrement}
                    disabled={isCartLoading}
                    className="w-14 h-full flex items-center justify-center bg-(--main-color) text-white hover:bg-(--main-hover-color) transition-colors duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-label="Decrease quantity"
                  >
                    {isCartLoading ? <Spinner /> : <Minus size={18} />}
                  </button>

                  <div className="flex-1 h-full flex items-center justify-center text-xl font-bold text-gray-900">
                    {cartQuantity}
                  </div>

                  <button
                    onClick={handleIncrement}
                    disabled={
                      isCartLoading ||
                      cartQuantity >= (selectedVariation?.stock_quantity ?? 0)
                    }
                    className="w-14 h-full flex items-center justify-center bg-(--main-color) text-white hover:bg-(--main-hover-color) transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    {isCartLoading ? <Spinner /> : <Plus size={18} />}
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleAddToCart}
                  disabled={isCartLoading}
                  className="p-2 w-full bg-(--main-color) border h-12 text-xl font-bold flex justify-center gap-2 items-center rounded-md cursor-pointer duration-300 border-(--main-hover-color) text-white group hover:bg-(--main-hover-color) disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isCartLoading ? (
                    <Spinner />
                  ) : (
                    <>
                      <ShoppingCart size={20} />
                      <p>{t("product.addToCart")}</p>
                    </>
                  )}
                </button>
              )}

              <div>
                <div className="p-2 bg-[#F7F7F7]">
                  <PaymentMethods />
                </div>
              </div>
            </div>

            {selectedVariation && (
              <div className="mt-2 text-[12px] text-[#666]">
                <span>
                  {t("product.sku")} {selectedVariation.sku}
                </span>
                {selectedVariation.stock_quantity > 0 &&
                  selectedVariation.stock_quantity < 10 && (
                    <span className="mt-1 block">
                      {selectedVariation.stock_quantity} {t("product.onlyLeft")}
                    </span>
                  )}
              </div>
            )}
          </div>
        </div>
      )}

      {isLightboxOpen && (
        <div className="fixed inset-0 mb-0 max-h-screen z-50 bg-black/95 flex items-center justify-center p-4">
          <button
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-4 cursor-pointer right-4 text-white text-4xl font-bold hover:text-gray-300 z-50"
            aria-label={t("product.closeGallery")}
          >
            ×
          </button>
          {product.images.length > 0 && (
            <div className="w-full max-w-5xl">
              <ImageGallery
                items={galleryImages}
                startIndex={selectedImage}
                showPlayButton={false}
                showFullscreenButton={true}
                showThumbnails={true}
                thumbnailPosition="bottom"
              />
            </div>
          )}
        </div>
      )}

      <div>
        <SpecialHeader size="large" title={t("product.overview")} />
        <div className="space-y-3">
          <div className="space-y-1">
            <p className="font-bold text-[#333]">{t("product.desc")}:</p>
            <div
              className="prose max-w-none"
              style={{ wordBreak: "break-word", overflowWrap: "break-word" }}
              dangerouslySetInnerHTML={{ __html: cleanContent }}
            />
          </div>
          <div className="grid grid-cols-1 mt-10 md:grid-cols-2 gap-x-8">
            {selectedVariation?.properties.map((el, index) => {
              const isEvenMobile = index % 2 === 0;
              const isEvenDesktop = Math.floor(index / 2) % 2 === 0;

              return (
                <div
                  key={el.id}
                  className={`flex items-start gap-2 p-3 ${
                    isEvenMobile ? "bg-gray-50" : "bg-white"
                  } ${isEvenDesktop ? "md:bg-gray-50" : "md:bg-white"}`}
                >
                  <p className="font-bold text-sm text-[#333] whitespace-nowrap">
                    {RenderElementLocale("name", locale, el)}:
                  </p>
                  <span className="text-sm text-[#666]">
                    {RenderElementLocale("value", locale, el)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div>
        <Reviews
          productId={product.id}
          productSlug={RenderElementLocale("slug", locale, product)}
          ratingStatistics={ratingStatistics}
          reviewsData={allReviews}
          pagination={reviewsPagination}
          onLoadMoreReviews={handleLoadMoreReviews}
        />
      </div>

      <div>
        <SimilarProducts
          invalidate={["related", product.id]}
          products={relatedProducts}
        />
      </div>
    </div>
  );
}
