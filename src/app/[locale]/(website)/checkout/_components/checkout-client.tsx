"use client";

import { getTranslator } from "@/lib/i18n";
import { useLocale } from "@/hooks/use-locale";
import {
  Home,
  Plus,
  CheckCircle2,
  MapPin,
  Truck,
  CreditCard,
} from "lucide-react";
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
import CheckoutSkeleton from "./checkout-skeleton";
import SelectCard from "./select-card";
import Section from "./section";
import { PaymentMethodsType } from "@/lib/types/checkout";

export default function CheckoutClient() {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const Axios = useAxios();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<"create" | "edit">("create");
  const [selectedGateway, setSelectedGateway] = useState<string>("");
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

  const { data: paymentMethods, isLoading: isLoadingpaymentMethods } = useQuery<
    PaymentMethodsType[]
  >({
    queryKey: ["paymentMethods"],
    queryFn: () => getPaymentsMethods(Axios),
    staleTime: 5 * 60 * 1000,
    retry: false,
  });

  const calculationsMutation = useMutation({
    mutationFn: (data: CheckoutFormData) => getCalculations(Axios, data),
  });

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    setError,
    clearErrors,
    reset,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      name: user?.name ?? "",
      email: user?.email ?? "",
      address_id: 0,
      delivery_method_id: 0,
      payment_method_id: 0,
      gateway: "",
      promo_code: "",
    },
  });

  const selectedAddressId = watch("address_id");
  const selectedDeliveryMethodId = watch("delivery_method_id");
  const selectedPaymentMethodId = watch("payment_method_id");
  const promoCode = watch("promo_code");

  const selectedDeliveryMethod = useMemo(
    () => deliveryMethods?.find((m) => m.id === selectedDeliveryMethodId),
    [deliveryMethods, selectedDeliveryMethodId],
  );
  const requiresAddress = selectedDeliveryMethod?.has_shipping_cost !== 0;

  const selectedPaymentMethod = useMemo(
    () => paymentMethods?.find((m) => m.id === selectedPaymentMethodId),
    [paymentMethods, selectedPaymentMethodId],
  );

  useEffect(() => {
    if (
      selectedPaymentMethod &&
      selectedPaymentMethod.payment_gateway.length > 0
    ) {
      const firstGateway = selectedPaymentMethod.payment_gateway[0].gateway;
      setSelectedGateway(firstGateway);
      setValue("gateway", firstGateway);
    } else {
      setSelectedGateway("");
      setValue("gateway", "");
    }
  }, [selectedPaymentMethodId]);

  useEffect(() => {
    if (user) {
      reset({
        name: user.name ?? "",
        email: user.email ?? "",
        address_id: 0,
        delivery_method_id: 0,
        payment_method_id: 0,
        gateway: "",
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
    if (selectedAddressId !== 0) {
      clearErrors("address_id");
    }
  }, [selectedAddressId]);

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
      if (deliveryId !== 0 && paymentId !== 0) {
        const currentDeliveryMethod = deliveryMethods?.find(
          (m) => m.id === deliveryId,
        );
        const needsAddress = currentDeliveryMethod?.has_shipping_cost !== 0;
        if (needsAddress && addressId === 0) return;

        const payload: Partial<CheckoutFormData> = {
          delivery_method_id: deliveryId,
          payment_method_id: paymentId,
          promo_code: promo,
        };
        if (needsAddress) payload.address_id = addressId;

        calculationsMutation.mutate(payload as CheckoutFormData);
      }
    },
    [deliveryMethods],
  );

  const prevSelectionsRef = useRef({ addressId: 0, deliveryId: 0, paymentId: 0 });
  useEffect(() => {
    const prev = prevSelectionsRef.current;
    const changed =
      prev.addressId !== selectedAddressId ||
      prev.deliveryId !== selectedDeliveryMethodId ||
      prev.paymentId !== selectedPaymentMethodId;

    if (changed) {
      prevSelectionsRef.current = {
        addressId: selectedAddressId,
        deliveryId: selectedDeliveryMethodId,
        paymentId: selectedPaymentMethodId,
      };
      triggerCalculations(
        selectedAddressId,
        selectedDeliveryMethodId,
        selectedPaymentMethodId,
        promoCode ?? "",
      );
    }
  }, [selectedAddressId, selectedDeliveryMethodId, selectedPaymentMethodId]);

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
    mutationFn: (values: CheckoutFormData) => makeOrder(Axios, values),
    onSuccess: (res: any) => {
      toast.success(t("checkout.successfully"));
      queryClient.invalidateQueries({ queryKey: queryKeys.cart() });
      queryClient.invalidateQueries({ queryKey: queryKeys.notifications() });
      router.replace(
        res.data.data.redirect_url ?? `/orders/${res.data.data.order.id}`,
      );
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
    if (requiresAddress && data.address_id === 0) {
      setError("address_id", { message: "checkout.address.required" });
      return;
    }
    const { address_id, ...rest } = data;
    const payload = requiresAddress ? { ...rest, address_id } : rest;
    makeOrderMutation.mutate(payload as CheckoutFormData);
  };

  if (
    isUserLoading ||
    isLoadingCart ||
    isLoadingDeliveryMethods ||
    isLoadingpaymentMethods ||
    isLoadingAddresses ||
    !addresses
  ) {
    return <CheckoutSkeleton />;
  }

  const handleAddNewAddress = () => {
    setDialogMode("create");
    setIsDialogOpen(true);
  };

  const calculatedPriceBefore = calculationsMutation.data?.price_before_offer;
  const calculatedSubtotal =
    calculationsMutation.data?.subtotal ?? subtotal ?? 0;
  const calculatedShipping = calculationsMutation.data?.shipping ?? 0;
  const calculatedTax = calculationsMutation.data?.tax ?? 0;
  const calculatedDiscount = calculationsMutation.data?.discount_of_offer ?? 0;
  const calculatedPromocodeDiscount =
    calculationsMutation.data?.discount_of_promo_code ?? 0;
  const calculatedTotalDiscount =
    calculationsMutation.data?.discount_total ?? 0;
  const calculatedTotal = calculationsMutation.data?.total ?? 0;

  const inputCls =
    "bg-neutral-50 border-neutral-200 rounded-xl h-11 focus-visible:ring-[var(--main-color)] transition-colors duration-200";

  return (
    <div className="animate-in fade-in duration-300">
      <SpecialBreadCrumb locale={locale} />
      <div className="mb-8">
        <SpecialHeader size="large" title={t("checkout.title")} />
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2 flex flex-col gap-5">
            <Section
              step={1}
              icon={<Home size={13} />}
              title={t("account.info.title")}
            >
              <div className="flex flex-col md:flex-row gap-4">
                <div className="md:w-1/2">
                  <label className="text-xs font-bold tracking-wider uppercase text-neutral-400 mb-2 block">
                    {t("account.info.phone")}
                  </label>
                  <div className="relative">
                    <Input
                      type="number"
                      inputMode="numeric"
                      disabled
                      className={`w-full pe-12 text-neutral-500 ${inputCls}`}
                      placeholder={t("login.phonePlaceholder")}
                      value={user?.phone}
                    />
                    <div className="absolute end-3 top-1/2 -translate-y-1/2">
                      <Flag_AR size={20} />
                    </div>
                  </div>
                </div>
                <div className="md:w-1/2">
                  <label className="text-xs font-bold tracking-wider uppercase text-neutral-400 mb-2 block">
                    {t("account.info.name")}
                  </label>
                  <Input
                    id="name"
                    type="text"
                    {...register("name")}
                    className={`w-full ${inputCls}`}
                    placeholder={t("account.info.name.placeholder")}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                      {t(errors.name.message as any)}
                    </p>
                  )}
                </div>
              </div>
              <div className="md:w-1/2 mt-4">
                <label className="text-xs font-bold tracking-wider uppercase text-neutral-400 mb-2 block">
                  {t("account.info.email")}
                </label>
                <Input
                  id="email"
                  type="text"
                  {...register("email")}
                  className={`w-full ${inputCls}`}
                  placeholder={t("account.info.email.placeholder")}
                />
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                    {t(errors.email.message as any)}
                  </p>
                )}
              </div>
            </Section>

            <Section
              step={2}
              icon={<Truck size={13} />}
              title={t("checkout.deliveryMethods")}
            >
              <div className="flex flex-col gap-2">
                {deliveryMethods?.map((el, index) => (
                  <SelectCard
                    key={index}
                    selected={selectedDeliveryMethodId === el.id}
                    onClick={() => setValue("delivery_method_id", el.id)}
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <div
                        className={`p-2 rounded-lg shrink-0 transition-colors duration-200 ${
                          selectedDeliveryMethodId === el.id
                            ? "bg-[var(--main-color)] text-white"
                            : "bg-neutral-200 text-neutral-500"
                        }`}
                      >
                        <Truck size={14} />
                      </div>
                      <span className="text-sm font-semibold text-neutral-700">
                        {RenderElementLocale("name", locale, el)}
                      </span>
                    </div>
                    {selectedDeliveryMethodId === el.id && (
                      <CheckCircle2
                        size={16}
                        className="shrink-0"
                        style={{ color: "var(--main-color)" }}
                      />
                    )}
                  </SelectCard>
                ))}
              </div>
            </Section>

            <div className="relative">
              {!requiresAddress && (
                <div className="absolute inset-0 bg-white/70 backdrop-blur-[2px] rounded-2xl z-10 cursor-not-allowed" />
              )}
              <Section
                step={3}
                icon={<MapPin size={13} />}
                title={t("checkout.address")}
              >
                <div className="flex flex-col gap-2">
                  {addresses?.map((el, index) => (
                    <SelectCard
                      key={index}
                      selected={selectedAddressId === el.id}
                      onClick={() => {
                        if (!requiresAddress) return;
                        setValue("address_id", el.id);
                        clearErrors("address_id");
                      }}
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div
                          className={`p-2 rounded-lg shrink-0 transition-colors duration-200 ${
                            selectedAddressId === el.id
                              ? "bg-[var(--main-color)] text-white"
                              : "bg-neutral-200 text-neutral-500"
                          }`}
                        >
                          <Home size={14} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-neutral-700 truncate">
                            {el.name}
                          </p>
                          <p className="text-xs text-neutral-400 truncate">
                            {el.value}
                          </p>
                        </div>
                      </div>
                      {selectedAddressId === el.id && (
                        <CheckCircle2
                          size={16}
                          className="shrink-0"
                          style={{ color: "var(--main-color)" }}
                        />
                      )}
                    </SelectCard>
                  ))}

                  <button
                    type="button"
                    onClick={handleAddNewAddress}
                    className="w-full mt-1 h-12 border-2 border-dashed border-neutral-200 rounded-xl flex items-center justify-center gap-2 text-sm font-semibold text-neutral-400 hover:border-[var(--main-color)] hover:text-[var(--main-color)] hover:bg-[var(--main-more-light-color)] transition-all duration-200 cursor-pointer"
                  >
                    <Plus size={16} />
                    {t("account.addresses.addNew")}
                  </button>
                </div>

                {errors.address_id && (
                  <p className="text-red-500 text-xs mt-3 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                    {t(errors.address_id.message as any)}
                  </p>
                )}
              </Section>
            </div>

            <Section
              step={4}
              icon={<CreditCard size={13} />}
              title={t("checkout.paymentMethods")}
            >
              <div className="flex flex-col gap-2">
                {paymentMethods?.map((el, index) => (
                  <div key={index} className="flex flex-col gap-2">
                    <SelectCard
                      selected={selectedPaymentMethodId === el.id}
                      onClick={() => setValue("payment_method_id", el.id)}
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <div
                          className={`p-2 rounded-lg shrink-0 transition-colors duration-200 ${
                            selectedPaymentMethodId === el.id
                              ? "bg-[var(--main-color)] text-white"
                              : "bg-neutral-200 text-neutral-500"
                          }`}
                        >
                          <CreditCard size={14} />
                        </div>
                        <span className="text-sm font-semibold text-neutral-700">
                          {RenderElementLocale("name", locale, el)}
                        </span>
                      </div>
                      {selectedPaymentMethodId === el.id && (
                        <CheckCircle2
                          size={16}
                          className="shrink-0"
                          style={{ color: "var(--main-color)" }}
                        />
                      )}
                    </SelectCard>

                    {selectedPaymentMethodId === el.id &&
                      el.payment_gateway.length > 0 && (
                        <div className="ms-4 flex flex-col gap-2">
                          {el.payment_gateway.map((gw) => (
                            <SelectCard
                              key={gw.id}
                              selected={selectedGateway === gw.gateway}
                              onClick={() => {
                                setSelectedGateway(gw.gateway);
                                setValue("gateway", gw.gateway);
                              }}
                            >
                              <div className="flex items-center gap-3 flex-1">
                                <div
                                  className={`p-2 rounded-lg shrink-0 transition-colors duration-200 ${
                                    selectedGateway === gw.gateway
                                      ? "bg-[var(--main-color)] text-white"
                                      : "bg-neutral-200 text-neutral-500"
                                  }`}
                                >
                                  <CreditCard size={14} />
                                </div>
                                <span className="text-sm font-semibold text-neutral-700">
                                  {RenderElementLocale("name", locale, gw)}
                                </span>
                              </div>
                              {selectedGateway === gw.gateway && (
                                <CheckCircle2
                                  size={16}
                                  className="shrink-0"
                                  style={{ color: "var(--main-color)" }}
                                />
                              )}
                            </SelectCard>
                          ))}
                        </div>
                      )}
                  </div>
                ))}
              </div>
            </Section>
          </div>

          <AddressDialog
            open={isDialogOpen}
            onOpenChange={setIsDialogOpen}
            mode={dialogMode}
          />
          <div className="lg:col-span-1 sticky top-25">
            <div className="flex flex-col gap-3">
              {/* Promo code card */}
              <div className="bg-white border border-neutral-100 rounded-2xl p-5 shadow-sm">
                <div className="relative">
                  <Input
                    type="text"
                    {...register("promo_code")}
                    className={`w-full pe-9 ${inputCls}`}
                    placeholder={t("checkout.promoCode.placeholder")}
                  />
                  {calculationsMutation.isPending && (
                    <div className="absolute end-3 top-1/2 -translate-y-1/2 text-neutral-400">
                      <Spinner size={16} />
                    </div>
                  )}
                  {!calculationsMutation.isPending &&
                    calculationsMutation.isSuccess &&
                    promoCode &&
                    calculatedDiscount > 0 && (
                      <div className="absolute end-3 top-1/2 -translate-y-1/2 text-green-500">
                        <CheckCircle2 size={16} />
                      </div>
                    )}
                </div>

                {!calculationsMutation.isPending &&
                  calculationsMutation.isSuccess &&
                  promoCode &&
                  calculatedDiscount > 0 && (
                    <p className="text-green-600 text-xs mt-2 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
                      {t("checkout.promoCode.valid")}
                    </p>
                  )}
                {!calculationsMutation.isPending &&
                  calculationsMutation.isError &&
                  promoCode && (
                    <p className="text-red-500 text-xs mt-2 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                      {t("checkout.promoCode.invalid")}
                    </p>
                  )}
              </div>

              {/* Order summary card */}
              <div className="bg-white border border-neutral-100 rounded-2xl p-5 shadow-sm">
                <h2 className="text-xs font-bold tracking-widest uppercase text-neutral-500 mb-5">
                  {t("cart.summary")}
                </h2>

                <div className="space-y-3 mb-5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-neutral-400">
                      {t("checkout.summary.priceBefore")}
                    </span>
                    <span className="font-semibold text-neutral-700 flex items-center gap-1">
                      {calculationsMutation.isPending ? (
                        <Spinner size={14} />
                      ) : (
                        <>
                          <span>{calculatedPriceBefore}</span>
                          <CurrencySVG size={13} color="main" />
                        </>
                      )}
                    </span>
                  </div>

                  {/* Discount */}
                  {calculatedDiscount > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-neutral-400">
                        {t("cart.discount")}
                      </span>
                      <span className="font-semibold text-green-600 flex items-center gap-1">
                        {calculationsMutation.isPending ? (
                          <Spinner size={14} />
                        ) : (
                          <>
                            <span>-{calculatedDiscount.toFixed()}</span>
                            <CurrencySVG size={13} color="main" />
                          </>
                        )}
                      </span>
                    </div>
                  )}

                  {calculatedPromocodeDiscount > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-neutral-400">
                        {t("checkout.summary.promocodeOffer")}
                      </span>
                      <span className="font-semibold text-green-600 flex items-center gap-1">
                        {calculationsMutation.isPending ? (
                          <Spinner size={14} />
                        ) : (
                          <>
                            <span>
                              -{calculatedPromocodeDiscount.toFixed()}
                            </span>
                            <CurrencySVG size={13} color="main" />
                          </>
                        )}
                      </span>
                    </div>
                  )}

                  {calculatedTotalDiscount !== calculatedDiscount && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-neutral-400">
                        {t("checkout.summary.discountTotal")}
                      </span>
                      <span className="font-semibold text-green-600 flex items-center gap-1">
                        {calculationsMutation.isPending ? (
                          <Spinner size={14} />
                        ) : (
                          <>
                            <span>-{calculatedTotalDiscount.toFixed()}</span>
                            <CurrencySVG size={13} color="main" />
                          </>
                        )}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-neutral-400">
                      {t("cart.subtotal")}
                    </span>
                    <span className="font-semibold text-neutral-700 flex items-center gap-1">
                      {calculationsMutation.isPending ? (
                        <Spinner size={14} />
                      ) : (
                        <>
                          <span>{calculatedSubtotal}</span>
                          <CurrencySVG size={13} color="main" />
                        </>
                      )}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-neutral-400">
                      {t("cart.shipping")}
                    </span>
                    <span className="font-semibold text-neutral-700 flex items-center gap-1">
                      {calculationsMutation.isPending ? (
                        <Spinner size={14} />
                      ) : (
                        <>
                          <span>{calculatedShipping}</span>
                          <CurrencySVG size={13} color="main" />
                        </>
                      )}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-neutral-400">
                      {t("checkout.summary.tax")}
                    </span>
                    <span className="font-semibold text-neutral-700 flex items-center gap-1">
                      {calculationsMutation.isPending ? (
                        <Spinner size={14} />
                      ) : (
                        <>
                          <span>{calculatedTax}</span>
                          <CurrencySVG size={13} color="main" />
                        </>
                      )}
                    </span>
                  </div>

                  {/* Total */}
                  <div className="border-t border-neutral-100 pt-4">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-neutral-800 text-sm">
                        {t("cart.total")}
                      </span>
                      <span className="text-xl font-black text-neutral-900 flex items-center gap-1">
                        {calculationsMutation.isPending ? (
                          <Spinner size={20} />
                        ) : (
                          <>
                            <span>{calculatedTotal.toFixed()}</span>
                            <CurrencySVG size={18} color="main" />
                          </>
                        )}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Submit button */}
                <Button
                  type="submit"
                  disabled={
                    makeOrderMutation.isPending ||
                    calculationsMutation.isPending
                  }
                  className="w-full h-12 rounded-xl font-bold tracking-wide text-sm transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60"
                  style={{ background: "var(--main-color)" }}
                >
                  {makeOrderMutation.isPending ? (
                    <Spinner size={20} />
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