"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import Flag_AR from "@/components/flags/flag_ar";
import { useLocale } from "@/hooks/use-locale";
import { getTranslator } from "@/lib/i18n";
import useAxios from "@/hooks/use-axios";
import { verifyOtpAndNewPhone, updatePhone } from "@/lib/apis/authClient";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/queries/queryKeys";
import { toast } from "sonner";
import Spinner from "@/components/spinner";
import { step1Schema, Step1Values, step2Schema, Step2Values } from "@/lib/schemas/update-phone.schema";

interface UpdatePhoneDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentPhone: string;
}

export default function UpdatePhoneDialog({
  open,
  onOpenChange,
  currentPhone,
}: UpdatePhoneDialogProps) {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const Axios = useAxios();
  const queryClient = useQueryClient();
  const code = process.env.NEXT_PUBLIC_CODE

  const {
    register: registerStep1,
    handleSubmit: handleSubmitStep1,
    setValue: setValueStep1,
    watch: watchStep1,
    reset: resetStep1,
    formState: { errors: errorsStep1 },
  } = useForm<Step1Values>({
    resolver: zodResolver(step1Schema),
    defaultValues: { current_otp: "", new_phone: "" },
  });

  const {
    handleSubmit: handleSubmitStep2,
    setValue: setValueStep2,
    watch: watchStep2,
    reset: resetStep2,
    formState: { errors: errorsStep2 },
  } = useForm<Step2Values>({
    resolver: zodResolver(step2Schema),
    defaultValues: { new_otp: "" },
  });

  const currentOtp = watchStep1("current_otp");
  const newPhone = watchStep1("new_phone");
  const newOtp = watchStep2("new_otp");

  const step1Mutation = useMutation({
    mutationFn: (values: Step1Values) =>
      verifyOtpAndNewPhone(Axios, {
        otp_code: values.current_otp,
        new_phone: values.new_phone,
      }),
    onError: (error: any) =>
      toast.error(error?.response?.data?.error ?? t("error")),
  });

  const step2Mutation = useMutation({
    mutationFn: (values: Step2Values) =>
      updatePhone(Axios, {
        otp_code: values.new_otp,
        new_phone: newPhone,
      }),
    onSuccess: () => {
      toast.success(t("account.info.updated"));
      queryClient.invalidateQueries({ queryKey: queryKeys.currentUser });
      handleClose();
    },
    onError: (error: any) =>
      toast.error(error?.response?.data?.error ?? t("error")),
  });

  const handleClose = () => {
    resetStep1();
    resetStep2();
    step1Mutation.reset();
    step2Mutation.reset();
    onOpenChange(false);
  };

  const onStep1Submit = (values: Step1Values) => {
    step1Mutation.mutate(values);
  };

  const onStep2Submit = (values: Step2Values) => {
    step2Mutation.mutate(values);
  };

  const isStep2 = step1Mutation.isSuccess;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t("account.phone.dialog.title")}</DialogTitle>
        </DialogHeader>

        {!isStep2 && (
          <form onSubmit={handleSubmitStep1(onStep1Submit)} className="space-y-6">

            <div className="flex flex-col items-center gap-4">
              <p className="text-sm text-center text-gray-600">
                {t("login.otpSent")} {currentPhone}
              </p>

              <div dir="ltr">
                <InputOTP
                  maxLength={4}
                  value={currentOtp}
                  onChange={(value) => setValueStep1("current_otp", value)}
                >
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                  </InputOTPGroup>
                </InputOTP>
              </div>

              {errorsStep1.current_otp && (
                <p className="text-red-500 text-xs">
                  {t(errorsStep1.current_otp.message as any)}
                </p>
              )}
            </div>

            <div>
              <label className="text-[#818181] mb-2 block text-sm">
                {t("account.phone.dialog.newPhone")}
              </label>
              <div className="relative">
                <Input
                  type="number"
                  inputMode="numeric"
                  className="w-full bg-white pe-20 text-[#666]"
                  placeholder={t("login.phonePlaceholder")}
                  {...registerStep1("new_phone")}
                />
                <div className="absolute end-4 top-1/2 -translate-y-1/2">
                  <div className="flex gap-2 items-center">
                    <span className="font-bold text-sm text-[#666]">+{code}</span>
                    <Flag_AR size={20} />
                  </div>
                </div>
              </div>
              {errorsStep1.new_phone && (
                <p className="text-red-500 text-xs mt-1">
                  {t(errorsStep1.new_phone.message as any)}
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full h-12"
              disabled={
                step1Mutation.isPending ||
                currentOtp.length < 4 ||
                !newPhone
              }
            >
              {step1Mutation.isPending ? <Spinner /> : t("account.phone.dialog.next")}
            </Button>
          </form>
        )}

        {isStep2 && (
          <form onSubmit={handleSubmitStep2(onStep2Submit)} className="space-y-6">

            <div className="flex flex-col items-center gap-4">
              <p className="text-sm text-center text-gray-600">
                {t("login.otpSent")} {newPhone}
              </p>

              <div dir="ltr">
                <InputOTP
                  maxLength={4}
                  value={newOtp}
                  onChange={(value) => setValueStep2("new_otp", value)}
                >
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                  </InputOTPGroup>
                </InputOTP>
              </div>

              {errorsStep2.new_otp && (
                <p className="text-red-500 text-xs">
                  {t(errorsStep2.new_otp.message as any)}
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full h-12"
              disabled={step2Mutation.isPending || newOtp.length < 4}
            >
              {step2Mutation.isPending ? <Spinner /> : t("account.phone.dialog.confirm")}
            </Button>
          </form>
        )}

      </DialogContent>
    </Dialog>
  );
}