import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useState } from "react";
import useAxios from "@/hooks/use-axios";
import { getUserClient } from "@/lib/apis/authClient";
import { addCartItem, updateCartItem, deleteCartItem, getCartItems } from "@/lib/apis/cart";
import { useCartStore } from "@/store/cart";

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
  isFetchingCart: boolean;
  isAddingToCart: boolean;
  isUpdatingCart: boolean;
  isDeletingFromCart: boolean;
};

export function useCartOperations(
  t: (key: any) => string,
): UseCartOperationsReturn {
  const Axios = useAxios();
  const queryClient = useQueryClient();
  const [updatingItemId, setUpdatingItemId] = useState<number | null>(null);
  const [deletingItemId, setDeletingItemId] = useState<number | null>(null);

  // Zustand store actions
  const addItem = useCartStore((state) => state.addItem);
  const decrementItem = useCartStore((state) => state.decrementItem);
  const removeItem = useCartStore((state) => state.removeItem);

  // Fetch user
  const { data: user, isLoading: isLoadingUser } = useQuery({
    queryKey: ["currentUser"],
    queryFn: () => getUserClient(Axios),
    staleTime: Infinity,
    gcTime: Infinity,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  const { data: cart, isFetching: isFetchingCart, isLoading: isLoadingCart } = useQuery({
    queryKey: ["currentUser", "cart"],
    queryFn: () => getCartItems(Axios),
    staleTime: Infinity,
    gcTime: Infinity,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  const addCartMutation = useMutation({
    mutationFn: (values: {
      items: Array<{ product_variation_id: number; quantity: number }>;
    }) => addCartItem(Axios, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["currentUser", "cart"] });
    },
    onError: () => {
      toast.error(t("error"));
    },
  });

  const updateCartMutation = useMutation({
    mutationFn: ({ id, quantity }: { id: number; quantity: number }) =>
      updateCartItem(Axios, id, { quantity }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["currentUser", "cart"] });
      setUpdatingItemId(null);
    },
    onError: () => {
      toast.error(t("error"));
      setUpdatingItemId(null);
    },
  });

  const deleteCartMutation = useMutation({
    mutationFn: (id: number) => deleteCartItem(Axios, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["currentUser", "cart"] });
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
    isFetchingCart,
    isAddingToCart: addCartMutation.isPending,
    isUpdatingCart: updateCartMutation.isPending,
    isDeletingFromCart: deleteCartMutation.isPending,
  };
}
