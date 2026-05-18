"use client";

import { ProductType } from "@/lib/types/product";
import { useState, useMemo, useEffect } from "react";
import { useLocale } from "@/hooks/use-locale";
import { getTranslator } from "@/lib/i18n";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { useQuery } from "@tanstack/react-query";
import useAxios from "@/hooks/use-axios";
import { getProductVariation } from "@/lib/apis/productsClient";
import { RenderElementLocale } from "@/helper/render-element-locale";
import { ShoppingCart, Plus, Minus, X, Bell, BellRing } from "lucide-react";
import { Button } from "@/components/ui/button";
import Spinner from "@/components/spinner";
import { useCartOperations } from "@/hooks/use-cart-operations";
import { useCartStore } from "@/store/cart";
import Image from "next/image";
import image_placeholder from "@/assets/image_placeholder.jpg";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  addProductReminder,
  removeProductReminder,
} from "@/lib/apis/product_reminder";
import { useProductReminders } from "@/lib/queries/useUserReminder";
import { queryKeys } from "@/lib/queries/queryKeys";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useIsMobile } from "@/hooks/use-mobile";
import CurrencySVG from "./currencySVG";

interface SelectVariationDialogProps {
  product: ProductType;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function SelectVariationDialog({
  product,
  open,
  onOpenChange,
}: SelectVariationDialogProps) {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const isMobile = useIsMobile();
  const Axios = useAxios();
  const queryClient = useQueryClient();
  const router = useRouter();
  const [selectedVariationId, setSelectedVariationId] = useState<number>(0);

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

  const { data: variations, isLoading: isLoadingVariations } = useQuery({
    queryKey: ["variations", product.id],
    queryFn: () => getProductVariation(Axios, product.id),
    enabled: open,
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
    onOpenChange(false);
  };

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

  const isCartLoading = isAddingToCart || isUpdatingCart || isDeletingFromCart;
  const isReminderLoading =
    addReminderMutation.isPending || removeReminderMutation.isPending;

  const content = (
    <div className="space-y-6">
      {isLoadingVariations ? (
        <div className="flex justify-center items-center py-10">
          <Spinner />
        </div>
      ) : (
        <>
          {/* Product Info */}
          <div className="flex gap-4">
            <div className="relative w-24 h-24 shrink-0 rounded-lg overflow-hidden border border-gray-200">
              <Image
                src={product.images[0]?.url || image_placeholder}
                alt={product.images[0]?.name || "product"}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900 line-clamp-2">
                {RenderElementLocale("name", locale, product)}
              </h3>
              {selectedVariation && (
                <div className="mt-2">
                  <div className="flex items-center gap-2">
                    {selectedVariation.offer ? (
                      <>
                        <span className="text-xl font-bold text-(--main-color) flex gap-1 items-end">
                          <span>
                            {selectedVariation.price - selectedVariation.offer}
                          </span>{" "}
                          <CurrencySVG size={24} color="black" />
                        </span>
                        <span className="text-sm text-gray-400 line-through flex gap-1 items-center">
                          <span>{selectedVariation.price}</span>{" "}
                          <CurrencySVG size={16} color="black" />
                        </span>
                      </>
                    ) : (
                      <span className="text-xl font-bold text-(--main-color) flex gap-1 items-end">
                        <span>{selectedVariation.price}</span>{" "}
                        <CurrencySVG size={24} color="black" />
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {isOutOfStock && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <span className="text-red-600 text-sm font-semibold">
                {t("product.outofstock")}
              </span>
            </div>
          )}

          {/* Sizes */}
          {availableSizes.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-3">
                {t("product.sizes")}
              </h4>
              <div className="flex flex-wrap gap-2">
                {availableSizes.map((size) => {
                  const isSelected = selectedVariation?.size.id === size.id;
                  const sizeLabel = RenderElementLocale("name", locale, size);
                  const isTruncated = sizeLabel?.length > 20;

                  return (
                    <div key={size.id} className="relative group">
                      <button
                        onClick={() => handleSizeSelect(size.id)}
                        className={`px-4 py-1.5 border rounded-lg text-[12px] font-medium transition-all cursor-pointer max-w-[115px] ${
                          isSelected
                            ? "border-gray-900 bg-gray-900 text-white"
                            : "border-gray-300 text-gray-700 hover:border-gray-900"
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
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Colors */}
          {availableColors.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-3">
                {t("product.colors")}
              </h4>
              <div className="flex flex-wrap gap-3">
                {availableColors.map((color) => {
                  const isAvailable = isColorAvailable(color.id);
                  const isSelected = selectedVariation?.color.id === color.id;

                  return (
                    <button
                      key={color.id}
                      onClick={() => handleColorSelect(color.id)}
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
                      aria-label={RenderElementLocale("name", locale, color)}
                    >
                      {isSelected && (
                        <svg
                          className="w-5 h-5 text-white mx-auto drop-shadow-lg"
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
                  );
                })}
              </div>
            </div>
          )}

          {/* Stock Info */}
          {selectedVariation &&
            selectedVariation.stock_quantity > 0 &&
            selectedVariation.stock_quantity < 10 && (
              <div className="text-sm text-orange-600">
                {selectedVariation.stock_quantity} {t("product.onlyLeft")}
              </div>
            )}

          {/* Add to Cart / Quantity Controls */}
          <div className="space-y-3 pt-4 border-t">
            {isOutOfStock ? (
              <button
                onClick={handleNotifyMe}
                disabled={isReminderLoading}
                className={`w-full h-12 font-semibold flex justify-center gap-2 items-center rounded-md cursor-pointer duration-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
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
                          selectedVariation?.is_in_reminder ? "fill-white" : ""
                        }
                      />
                    ) : (
                      <Bell
                        size={20}
                        className={
                          selectedVariation?.is_in_reminder ? "fill-white" : ""
                        }
                      />
                    )}
                    <span>
                      {selectedVariation?.is_in_reminder
                        ? t("product.reminderSet")
                        : t("product.notifyme")}
                    </span>
                  </>
                )}
              </button>
            ) : cartQuantity > 0 ? (
              <div className="flex items-center w-full h-12 border border-(--main-hover-color) rounded-md overflow-hidden">
                <button
                  onClick={handleDecrement}
                  disabled={isCartLoading}
                  className="w-14 h-full flex items-center justify-center bg-(--main-color) text-white hover:bg-(--main-hover-color) transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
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
              <Button
                onClick={handleAddToCart}
                disabled={isCartLoading}
                className="w-full h-12 text-lg"
                size="lg"
              >
                {isCartLoading ? (
                  <Spinner />
                ) : (
                  <>
                    <ShoppingCart size={20} className="mr-2" />
                    {t("product.addToCart")}
                  </>
                )}
              </Button>
            )}
          </div>
        </>
      )}
    </div>
  );

  if (isMobile) {
    return (
      <Drawer open={open} onOpenChange={onOpenChange}>
        <DrawerContent className="max-h-[90vh]">
          <DrawerHeader className="relative">
            <DrawerTitle></DrawerTitle>
            <DialogDescription></DialogDescription>
          </DrawerHeader>
          <div className="overflow-y-auto px-4 pb-8">{content}</div>
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader className="sr-only">
          <DialogTitle></DialogTitle>
          <DialogDescription></DialogDescription>
        </DialogHeader>
        {content}
      </DialogContent>
    </Dialog>
  );
}
