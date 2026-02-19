"use client";

import { getTranslator } from "@/lib/i18n";
import { useLocale } from "@/hooks/use-locale";
import { Home, Plus } from "lucide-react";
import { useEffect, useMemo, useState, useCallback, useRef } from "react";
import { useUserCart } from "@/lib/queries/useUserCart";
import SpecialBreadCrumb from "@/components/bread-crumb-component";
import SpecialHeader from "@/components/special-header";
import { useCurrentUser } from "@/lib/queries/useCurrentUser";
import { Input } from "@/components/ui/input";
import Flag_AR from "@/components/flags/flag_ar";
import { getAddresses } from "@/lib/apis/address";
import useAxios from "@/hooks/use-axios";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import AddressDialog from "@/components/address-dialog";
import {
  getCalculations,
  getDeliveryMethods,
  getPaymentsMethods,
  makeOrder,
} from "@/lib/apis/checkout";
import { RenderElementLocale } from "@/helper/render-element-locale";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckoutFormData,
  checkoutSchema,
} from "@/lib/schemas/checkout.schema";
import Spinner from "@/components/spinner";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { queryKeys } from "@/lib/queries/queryKeys";
import CurrencySVG from "@/components/currencySVG";
import { useRouter } from "next/navigation";

export default function CheckoutClient() {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const Axios = useAxios();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<"create" | "edit">("create");
  const queryClient = useQueryClient();
  const router = useRouter();
  const promoDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { data: cartItems, isLoading: isLoadingCart } = useUserCart();
  const { data: user, isLoading: isUserLoading } = useCurrentUser();
  const { data: addresses, isLoading: isLoadingAddresses } = useQuery({
    queryKey: ["currentUser", "addresses"],
    queryFn: () => getAddresses(Axios),
    staleTime: 5 * 60 * 1000,
    retry: false,
    enabled: !!user,
  });

  const { data: deliveryMethods, isLoading: isLoadingDeliveryMethods } =
    useQuery({
      queryKey: ["deliveryMethods"],
      queryFn: () => getDeliveryMethods(Axios),
      staleTime: 5 * 60 * 1000,
      retry: false,
    });

  const { data: paymentMethods, isLoading: isLoadingpaymentMethods } = useQuery(
    {
      queryKey: ["paymentMethods"],
      queryFn: () => getPaymentsMethods(Axios),
      staleTime: 5 * 60 * 1000,
      retry: false,
    },
  );

  const calculationsMutation = useMutation({
    mutationFn: (data: CheckoutFormData) => getCalculations(Axios, data),
  });

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      address_id: 0,
      delivery_method_id: 0,
      payment_method_id: 0,
      promo_code: "",
    },
  });

  const selectedAddressId = watch("address_id");
  const selectedDeliveryMethodId = watch("delivery_method_id");
  const selectedPaymentMethodId = watch("payment_method_id");
  const promoCode = watch("promo_code");

  useEffect(() => {
    if (user) {
      reset({
        address_id: 0,
        delivery_method_id: 0,
        payment_method_id: 0,
        promo_code: "",
      });
    }
  }, [user, reset]);

  useEffect(() => {
    if (addresses && addresses.length > 0 && selectedAddressId === 0) {
      setValue("address_id", addresses[0].id);
    }
  }, [addresses, selectedAddressId, setValue]);

  useEffect(() => {
    if (
      deliveryMethods &&
      deliveryMethods.length > 0 &&
      selectedDeliveryMethodId === 0
    ) {
      setValue("delivery_method_id", deliveryMethods[0].id);
    }
  }, [deliveryMethods, selectedDeliveryMethodId, setValue]);

  useEffect(() => {
    if (
      paymentMethods &&
      paymentMethods.length > 0 &&
      selectedPaymentMethodId === 0
    ) {
      setValue("payment_method_id", paymentMethods[0].id);
    }
  }, [paymentMethods, selectedPaymentMethodId, setValue]);

  const triggerCalculations = useCallback(
    (
      addressId: number,
      deliveryId: number,
      paymentId: number,
      promo: string,
    ) => {
      if (addressId !== 0 && deliveryId !== 0 && paymentId !== 0) {
        calculationsMutation.mutate({
          address_id: addressId,
          delivery_method_id: deliveryId,
          payment_method_id: paymentId,
          promo_code: promo,
        });
      }
    },
    [],
  );

  // Trigger immediately when address/delivery/payment changes
  useEffect(() => {
    if (
      selectedAddressId !== 0 &&
      selectedDeliveryMethodId !== 0 &&
      selectedPaymentMethodId !== 0
    ) {
      triggerCalculations(
        selectedAddressId,
        selectedDeliveryMethodId,
        selectedPaymentMethodId,
        promoCode ?? "",
      );
    }
  }, [selectedAddressId, selectedDeliveryMethodId, selectedPaymentMethodId]);

  // Debounced trigger for promo code input (1s delay)
  useEffect(() => {
    if (promoDebounceRef.current) clearTimeout(promoDebounceRef.current);

    promoDebounceRef.current = setTimeout(() => {
      triggerCalculations(
        selectedAddressId,
        selectedDeliveryMethodId,
        selectedPaymentMethodId,
        promoCode ?? "",
      );
    }, 1000);

    return () => {
      if (promoDebounceRef.current) clearTimeout(promoDebounceRef.current);
    };
  }, [promoCode]);

  const makeOrderMutation = useMutation({
    mutationFn: (values: {
      address_id: number;
      delivery_method_id: number;
      payment_method_id: number;
      promo_code?: string | undefined;
    }) => makeOrder(Axios, values),
    onSuccess: (res: any) => {
      toast.success(t("checkout.successfully"));
      queryClient.invalidateQueries({ queryKey: queryKeys.cart() });
      queryClient.invalidateQueries({ queryKey: queryKeys.notifications() });
      router.replace(`/orders/${res.data.data.order.id}`);
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message || t("error"));
    },
  });

  const subtotal = useMemo(() => {
    return cartItems?.reduce((acc, item) => {
      const price = item.product_variation.offer
        ? item.product_variation.price - item.product_variation.offer
        : item.product_variation.price;
      return acc + price * item.quantity;
    }, 0);
  }, [cartItems]);

  const onSubmit = (data: CheckoutFormData) => {
    makeOrderMutation.mutate(data);
  };

  if (
    isUserLoading ||
    isLoadingCart ||
    isLoadingDeliveryMethods ||
    isLoadingpaymentMethods ||
    isLoadingAddresses ||
    !addresses
  ) {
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

  const handleAddNewAddress = () => {
    setDialogMode("create");
    setIsDialogOpen(true);
  };

  const calculatedSubtotal =
    calculationsMutation.data?.subtotal ?? subtotal ?? 0;
  const calculatedShipping = calculationsMutation.data?.shipping ?? 0;
  const calculatedDiscount = calculationsMutation.data?.discount ?? 0;
  const calculatedTotal = calculationsMutation.data?.total ?? 0;

  return (
    <div>
      <SpecialBreadCrumb locale={locale} />
      <div className="mb-6">
        <SpecialHeader size="large" title={t("checkout.title")} />
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="flex flex-col gap-4">
              {/* Account Info */}
              <section className="bg-[#f9f9f8] py-8 px-4 rounded-md">
                <h2 className="text-[#818181] font-bold mb-10">
                  {t("account.info.title")}
                </h2>
                <div className="flex flex-col md:flex-row gap-x-2 gap-y-4">
                  <div className="md:w-1/2">
                    <label
                      className="text-[#818181] mb-2 block text-sm"
                      htmlFor="phone"
                    >
                      {t("account.info.phone")}
                    </label>
                    <div className="relative">
                      <Input
                        type="number"
                        inputMode="numeric"
                        disabled={true}
                        className="w-full bg-white pe-20 text-[#666]"
                        placeholder={t("login.phonePlaceholder")}
                        value={user?.phone}
                      />
                      <div className="absolute end-4 top-1/2 -translate-y-1/2">
                        <div className="flex gap-2 items-center">
                          <Flag_AR size={20} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="md:w-1/2">
                    <label
                      className="text-[#818181] mb-2 block text-sm"
                      htmlFor="name"
                    >
                      {t("account.info.name")}
                    </label>
                    <Input
                      id="name"
                      type="text"
                      className="w-full bg-white"
                      placeholder={t("account.info.name.placeholder")}
                    />
                  </div>
                </div>
                <div className="md:w-1/2 mt-4">
                  <label
                    className="text-[#818181] mb-2 block text-sm"
                    htmlFor="email"
                  >
                    {t("account.info.email")}
                  </label>
                  <Input
                    id="email"
                    type="text"
                    className="w-full bg-white"
                    placeholder={t("account.info.email.placeholder")}
                  />
                </div>
              </section>

              {/* Address */}
              <section className="bg-[#F8F8F8] mt-10 py-10 px-6 rounded-md">
                <h2 className="text-[#818181] font-bold mb-10">
                  {t("checkout.address")}
                </h2>
                <div className="items-center text-[#666] gap-4">
                  {addresses?.map((el, index) => (
                    <button
                      type="button"
                      className={`bg-white cursor-pointer w-full border text-start p-4 flex items-center gap-6 rounded-md hover:border-(--main-color) hover:bg-(--main-more-light-color)! transition-colors ${
                        selectedAddressId === el.id
                          ? "border-(--main-color) bg-(--main-more-light-color)!"
                          : "border-white"
                      }`}
                      key={index}
                      onClick={() => setValue("address_id", el.id)}
                    >
                      <div className="p-3 border border-[#666] rounded-full">
                        <Home size={25} />
                      </div>
                      <div>
                        <p className="text-[12px]">{el.name}</p>
                        <p className="text-[#B1B1B1] text-sm">{el.value}</p>
                      </div>
                    </button>
                  ))}
                  <button
                    type="button"
                    className="cursor-pointer w-full h-21.25 mt-4 border border-dashed border-black text-start p-4 flex items-center gap-2 text-sm rounded-md hover:bg-gray-50 transition-colors"
                    onClick={handleAddNewAddress}
                  >
                    <Plus />
                    <p className="font-bold">{t("account.addresses.addNew")}</p>
                  </button>
                </div>
                {errors.address_id && (
                  <p className="text-red-500 text-xs mt-2">
                    {t(errors.address_id.message as any)}
                  </p>
                )}
              </section>

              {/* Delivery Methods */}
              <section className="bg-[#F8F8F8] mt-10 py-10 px-6 rounded-md">
                <h2 className="text-[#818181] font-bold mb-10">
                  {t("checkout.deliveryMethods")}
                </h2>
                <div className="flex flex-wrap items-center text-[#666] gap-4">
                  {deliveryMethods?.map((el, index) => (
                    <button
                      type="button"
                      className={`bg-white cursor-pointer hover:border-(--main-color) hover:bg-(--main-more-light-color)! border text-start p-4 w-full text-sm font-bold flex items-center gap-6 rounded-md transition-colors ${
                        selectedDeliveryMethodId === el.id
                          ? "border-(--main-color) bg-(--main-more-light-color)!"
                          : "border-white"
                      }`}
                      key={index}
                      onClick={() => setValue("delivery_method_id", el.id)}
                    >
                      <div>
                        <p>{RenderElementLocale("name", locale, el)}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </section>

              {/* Payment Methods */}
              <section className="bg-[#F8F8F8] mt-10 py-10 px-6 rounded-md">
                <h2 className="text-[#818181] font-bold mb-10">
                  {t("checkout.paymentMethods")}
                </h2>
                <div className="flex flex-wrap items-center text-[#666] gap-4">
                  {paymentMethods?.map((el, index) => (
                    <button
                      type="button"
                      className={`bg-white cursor-pointer border text-start p-4 w-full text-sm font-bold flex items-center gap-6 rounded-md hover:border-(--main-color) hover:bg-(--main-more-light-color)! transition-colors ${
                        selectedPaymentMethodId === el.id
                          ? "border-(--main-color) bg-(--main-more-light-color)!"
                          : "border-white"
                      }`}
                      key={index}
                      onClick={() => setValue("payment_method_id", el.id)}
                    >
                      <div>
                        <p>{RenderElementLocale("name", locale, el)}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            </div>
          </div>

          <AddressDialog
            open={isDialogOpen}
            onOpenChange={setIsDialogOpen}
            mode={dialogMode}
          />

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-4">
              {/* Promo Code */}
              <div className="mb-2 border rounded-lg p-5 bg-white shadow-sm">
                <div className="relative">
                  <Input
                    type="text"
                    {...register("promo_code")}
                    className="w-full bg-white pe-10"
                    placeholder={t("checkout.promoCode.placeholder")}
                  />
                  {calculationsMutation.isPending && (
                    <div className="absolute end-3 top-1/2 -translate-y-1/2">
                      <Spinner size={18} />
                    </div>
                  )}
                </div>
                {!calculationsMutation.isPending &&
                  calculationsMutation.isSuccess &&
                  promoCode &&
                  calculatedDiscount > 0 && (
                    <p className="text-green-600 text-xs mt-2">
                      ✓ {t("checkout.promoCode.valid")}
                    </p>
                  )}
                {!calculationsMutation.isPending &&
                  calculationsMutation.isError &&
                  promoCode && (
                    <p className="text-red-500 text-xs mt-2">
                      {t("checkout.promoCode.invalid")}
                    </p>
                  )}
              </div>

              {/* Summary */}
              <div className="border rounded-lg p-5 relative shadow-sm">
                <div
                  className={`absolute ${calculationsMutation.isPending ? "" : "hidden"} w-full h-full bg-black rounded-lg top-0 left-0 opacity-30`}
                ></div>
                <div
                  className={`absolute opacity-100 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ${calculationsMutation.isPending ? "" : "hidden"}`}
                >
                  <Spinner size={40} />
                </div>

                <h2 className="text-lg font-semibold text-gray-800 mb-4">
                  {t("cart.summary")}
                </h2>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">{t("cart.subtotal")}</span>
                    <span className="font-semibold text-black flex gap-1 items-end">
                      <span>{calculatedSubtotal}</span>
                      <CurrencySVG size={16} color="black" />
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">{t("cart.shipping")}</span>
                    <span className="font-semibold text-black flex gap-1 items-end">
                      <span>{calculatedShipping}</span>
                      <CurrencySVG size={16} color="black" />
                    </span>
                  </div>

                  {calculatedDiscount > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">
                        {t("cart.discount")}
                      </span>
                      <span className="font-semibold text-green-600 flex gap-1 items-end">
                        <span>-{calculatedDiscount.toFixed()}</span>
                        <CurrencySVG size={16} color="green" />
                      </span>
                    </div>
                  )}

                  <div className="border-t pt-3">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-gray-800">
                        {t("cart.total")}
                      </span>
                      <span className="text-lg font-bold text-black flex gap-1 items-end">
                        <span>{calculatedTotal.toFixed()}</span>
                        <CurrencySVG size={24} color="black" />
                      </span>
                    </div>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 disabled:cursor-not-allowed"
                  disabled={makeOrderMutation.isPending}
                >
                  {makeOrderMutation.isPending ? (
                    <Spinner />
                  ) : (
                    t("checkout.payment")
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
