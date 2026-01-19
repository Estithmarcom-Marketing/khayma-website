"use client"

import Flag_AR from "@/components/flags/flag_ar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { LoginFormData, loginSchema } from "@/lib/schemas"

interface LoginFormProps {
  onSuccess: (phone: string) => void
}

export default function LoginForm({ onSuccess }: LoginFormProps) {
  const locale = useLocale()
  const { t } = getTranslator(locale)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      phone: "",
    },
  })

  const phone = watch("phone")

  const onSubmit = async (values: LoginFormData) => {
    console.log("Phone submitted:", values.phone)
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    onSuccess(values.phone)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 w-full">
      <div>
        <div className="relative">
          <Input
            type="text"
            inputMode="numeric"
            className="h-12 pe-10"
            placeholder={t("login.phonePlaceholder")}
            {...register("phone")}
          />
          <div className="absolute end-4 top-1/2 -translate-y-1/2">
            <Flag_AR size={20} />
          </div>
        </div>
        {errors.phone && (
          <p className="text-[11px] text-red-500 mt-2">
            {t(errors.phone.message as any)}
          </p>
        )}
        <Button
          type="submit"
          className="w-full disabled:bg-[#EEEEEE] disabled:text-black disabled:border-[#EEEEEE] font-bold mt-4 h-12"
          disabled={isSubmitting || !phone || phone.trim() === ""}
        >
          {t("login.continue")}
        </Button>
      </div>
    </form>
  )
}