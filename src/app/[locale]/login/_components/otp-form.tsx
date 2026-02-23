"use client";

import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { useLocale } from "@/hooks/use-locale";
import { getTranslator } from "@/lib/i18n";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { OtpFormData, otpSchema } from "@/lib/schemas";
import { ArrowLeft } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { login, sendOtp } from "@/lib/apis/authClient";
import useAxios from "@/hooks/use-axios";
import { toast } from "sonner";
import { useRouter, useSearchParams } from "next/navigation";
import Spinner from "@/components/spinner";
import Cookies from "js-cookie";
import { useCartStore } from "@/store/cart";
import { addCartItem } from "@/lib/apis/cartClient";

interface OtpFormProps {
  phone: string;
  onBack: () => void;
}

interface LoginResponse {
  data: {
    data: {
      token?: string;
    };
  };
}

export default function OtpForm({ phone, onBack }: OtpFormProps) {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const Axios = useAxios();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect");
  const guestCartItems = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);

  const {
    setValue,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<OtpFormData>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp_code: "",
    },
  });

  const otp = watch("otp_code");

  const mergeCartMutation = useMutation({
    mutationFn: (values: {
      items: Array<{ product_variation_id: number; quantity: number }>;
    }) => addCartItem(Axios, values),
    onSuccess: () => {
      clearCart();
    },
    onError: (err: any) => {
      console.error("Failed to merge cart:", err);
      toast.error(t("cart.mergeFailed") || "Failed to sync cart");
    },
  });

  const loginMutation = useMutation<
    LoginResponse,
    any,
    { phone: string; otp_code: string }
  >({
    mutationFn: (values: { phone: string; otp_code: string }) =>
      login(Axios, values),
    onError: (err: any) => {
      toast.error(err.response?.data?.message || t("error"));
    },
    onSuccess: async (data) => {
      if (data?.data?.data?.token) {
        Cookies.set("access_token", data.data.data.token, {
          expires: 7,
          secure: process.env.NODE_ENV === "production",
          sameSite: "strict",
          path: "/",
        });
      }

      toast.success(t("login.success"));

      if (guestCartItems.length > 0) {
        const cartItemsToMerge = guestCartItems.map((item) => ({
          product_variation_id: item.product_variation.id,
          quantity: item.quantity,
        }));

        await mergeCartMutation.mutateAsync({ items: cartItemsToMerge });
      }

      if (redirect) {
        router.replace(redirect);
      } else {
        router.replace(`/`);
      }
    },
  });

  const reSendOtpMutation = useMutation({
    mutationFn: (phone: string) => sendOtp(Axios, phone),
    onError: (err: any) => {
      toast.error(err.response?.data?.message || t("error"));
    },
    onSuccess: () => {
      toast.success(t("login.otpSentToast"));
    },
  });

  const onSubmit = async (values: OtpFormData) => {
    loginMutation.mutate({
      phone,
      otp_code: values.otp_code,
    });
  };

  const handleResendOTP = () => {
    reSendOtpMutation.mutate(phone);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 w-full">
      <div>
        <p className="text-sm text-center text-gray-600 mb-4">
          {t("login.otpSent")} {phone}
        </p>

        <div dir="ltr">
          <InputOTP
            maxLength={4}
            value={otp}
            onChange={(value) => setValue("otp_code", value)}
          >
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
            </InputOTPGroup>
          </InputOTP>
        </div>

        {errors.otp_code && (
          <p className="text-[11px] text-red-500 mt-2 text-center">
            {t(errors.otp_code.message as any)}
          </p>
        )}

        <Button
          type="submit"
          className="w-full disabled:cursor-not-allowed disabled:opacity-50 font-bold mt-4 h-12"
          disabled={loginMutation.isPending || !otp || otp.length !== 4}
        >
          {loginMutation.isPending ? <Spinner /> : t("login.continue")}
        </Button>

        <div className="flex justify-between items-center mt-2">
          <button
            type="button"
            onClick={onBack}
            className="flex cursor-pointer items-center gap-2 text-[12px] text-gray-600 hover:underline"
          >
            <ArrowLeft
              className={`${locale === "ar" ? "rotate-180" : ""}`}
              size={16}
            />
            {t("login.back")}
          </button>

          <button
            type="button"
            onClick={handleResendOTP}
            className="text-[12px] cursor-pointer text-center text-(--main-color) hover:underline"
          >
            {reSendOtpMutation.isPending
              ? t("login.resendingOtp")
              : t("login.resendOtp")}
          </button>
        </div>
      </div>
    </form>
  );
}
