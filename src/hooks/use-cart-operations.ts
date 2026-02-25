import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useState } from "react";
import useAxios from "@/hooks/use-axios";
import {
  addCartItem,
  updateCartItem,
  deleteCartItem,
} from "@/lib/apis/cartClient";
import { useCartStore } from "@/store/cart";
import { useCurrentUser } from "@/lib/queries/useCurrentUser";
import { useUserCart } from "@/lib/queries/useUserCart";
import { queryKeys } from "@/lib/queries/queryKeys";
import { usePathname, useRouter } from "next/navigation";

type CartItemData = {
  id: number;
  quantity: number;
  product: {
    name_ar: string;
    name_en: string;
    slug_ar: string;
    slug_en: string;
    images: any[];
  };
  product_variation: any;
};

type UseCartOperationsReturn = {
  user: any;
  cart: any;
  isLoadingUser: boolean;
  isLoadingCart: boolean;
  addToCart: (item: CartItemData, successMessage: string) => void;
  incrementQuantity: (item: CartItemData, successMessage: string) => void;
  decrementQuantity: (
    item: CartItemData,
    successMessage: string,
    removeMessage: string,
  ) => void;
  removeFromCart: (
    id: number,
    variationId: number,
    successMessage: string,
  ) => void;
  isItemLoading: (itemId: number) => boolean;
  isAddingToCart: boolean;
  isUpdatingCart: boolean;
  isDeletingFromCart: boolean;
};

export function useCartOperations(
  t: (key: any) => string,
): UseCartOperationsReturn {
  const Axios = useAxios();
  const queryClient = useQueryClient();
  const pathname = usePathname();
  const router = useRouter();
  const [updatingItemId, setUpdatingItemId] = useState<number | null>(null);
  const [deletingItemId, setDeletingItemId] = useState<number | null>(null);

  // Zustand store actions
  const addItem = useCartStore((state) => state.addItem);
  const decrementItem = useCartStore((state) => state.decrementItem);
  const removeItem = useCartStore((state) => state.removeItem);

  const { data: user, isLoading: isLoadingUser } = useCurrentUser();
  const { data: cart, isLoading: isLoadingCart } = useUserCart();

  const addCartMutation = useMutation({
    mutationFn: (values: {
      items: Array<{ product_variation_id: number; quantity: number }>;
    }) => addCartItem(Axios, values),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.cart() });
    },
    onError: () => {
      toast.error(t("error"));
    },
  });

  const updateCartMutation = useMutation({
    mutationFn: ({ id, quantity }: { id: number; quantity: number }) =>
      updateCartItem(Axios, id, { quantity }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.cart() });
      setUpdatingItemId(null);
    },
    onError: () => {
      toast.error(t("error"));
      setUpdatingItemId(null);
    },
  });

  const deleteCartMutation = useMutation({
    mutationFn: (id: number) => deleteCartItem(Axios, id),

    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.cart() });
      const segments = pathname.split("/").filter(Boolean);
      const pathWithoutLocale = segments.slice(1).join("/");
      const cart = queryClient.getQueryData<any[]>(queryKeys.cart());
      console.log(cart?.length);
      console.log(pathWithoutLocale);
      if (cart?.length === 0 && pathWithoutLocale === "checkout") {
        window.location.href = `/`;
      }

      setDeletingItemId(null);
    },

    onError: () => {
      toast.error(t("error"));
      setDeletingItemId(null);
    },
  });

  const addToCart = (item: CartItemData, successMessage: string) => {
    if (user) {
      const items = [
        {
          product_variation_id: item.product_variation.id,
          quantity: item.quantity,
        },
      ];

      addCartMutation.mutate(
        { items },
        {
          onSuccess: () => {
            toast.success(successMessage);
          },
        },
      );
    } else {
      addItem(item);
      toast.success(successMessage);
    }
  };

  const incrementQuantity = (item: CartItemData, successMessage: string) => {
    if (user) {
      setUpdatingItemId(item.id);
      updateCartMutation.mutate(
        {
          id: item.product_variation.id,
          quantity: item.quantity + 1,
        },
        {
          onSuccess: () => {
            toast.success(successMessage);
          },
        },
      );
    } else {
      addItem({
        ...item,
        quantity: 1,
      });
      toast.success(successMessage);
    }
  };

  const decrementQuantity = (
    item: CartItemData,
    successMessage: string,
    removeMessage: string,
  ) => {
    if (user) {
      if (item.quantity <= 1) {
        setDeletingItemId(item.id);
        deleteCartMutation.mutate(item.product_variation.id, {
          onSuccess: () => {
            toast.success(removeMessage);
          },
        });
      } else {
        setUpdatingItemId(item.id);
        updateCartMutation.mutate(
          {
            id: item.product_variation.id,
            quantity: item.quantity - 1,
          },
          {
            onSuccess: () => {
              toast.success(successMessage);
            },
          },
        );
      }
    } else {
      const willRemove = item.quantity <= 1;
      decrementItem(item.id);
      toast.success(willRemove ? removeMessage : successMessage);
    }
  };

  const removeFromCart = (
    id: number,
    variationId: number,
    successMessage: string,
  ) => {
    if (user) {
      setDeletingItemId(id);
      deleteCartMutation.mutate(variationId, {
        onSuccess: () => {
          toast.success(successMessage);
        },
      });
    } else {
      removeItem(id);
      toast.success(successMessage);
    }
  };

  const isItemLoading = (itemId: number) => {
    return deletingItemId === itemId || updatingItemId === itemId;
  };

  return {
    user,
    cart,
    isLoadingUser,
    isLoadingCart,
    addToCart,
    incrementQuantity,
    decrementQuantity,
    removeFromCart,
    isItemLoading,
    isAddingToCart: addCartMutation.isPending,
    isUpdatingCart: updateCartMutation.isPending,
    isDeletingFromCart: deleteCartMutation.isPending,
  };
}
