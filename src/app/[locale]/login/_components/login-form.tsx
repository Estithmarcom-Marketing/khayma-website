"use client"

import Flag_AR from "@/components/flags/flag_ar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { LoginFormData, loginSchema } from "@/lib/schemas"
import { useMutation } from "@tanstack/react-query"
import { sendOtp } from "@/lib/apis/authClient"
import useAxios from "@/hooks/use-axios"
import { useState } from "react"
import { toast } from "sonner"
import Spinner from "@/components/spinner"

interface LoginFormProps {
  onSuccess: (phone: string) => void
}

export default function LoginForm({ onSuccess }: LoginFormProps) {
  const locale = useLocale()
  const code = "+20"
  const { t } = getTranslator(locale)
  const Axios = useAxios()
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      phone: "",
    },
  })

  const phone = watch("phone")

  const sendOtpMutation = useMutation({
    mutationFn: (phone: string) => sendOtp(Axios, phone),
    onError: (err: any) => {
      toast.error(err.response?.data?.message || t("error"))
    },
    onSuccess: (data, phone) => {
      toast.success(t("login.otpSentToast"))
      onSuccess(phone)
    },
  })

  const onSubmit = async (values: LoginFormData) => {
    const fullPhone = code + values.phone
    sendOtpMutation.mutate(fullPhone)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 w-full">
      <div>
        <div className="relative">
          <Input
            type="number"
            inputMode="numeric"
            className="h-12 pe-20"
            placeholder={t("login.phonePlaceholder")}
            {...register("phone")}
          />
          <div className="absolute end-4 top-1/2 -translate-y-1/2">
            <div className="flex gap-2 items-center">
              <span className="font-bold text-sm text-[#666]">{code}</span>
              <Flag_AR size={20} />
            </div>
          </div>
        </div>
        {errors.phone && (
          <p className="text-[11px] text-red-500 mt-2">
            {t(errors.phone.message as any)}
          </p>
        )}
        <Button
          type="submit"
          className="w-full disabled:cursor-not-allowed disabled:opacity-50 font-bold mt-4 h-12"
          disabled={sendOtpMutation.isPending || !phone || phone.trim() === ""}
        >
          {sendOtpMutation.isPending ? <Spinner /> : t("login.continue")}
        </Button>
      </div>
    </form>
  )
}
