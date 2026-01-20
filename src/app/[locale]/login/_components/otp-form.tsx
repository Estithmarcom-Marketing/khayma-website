"use client"

import { Button } from "@/components/ui/button"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { OtpFormData, otpSchema } from "@/lib/schemas"
import { ArrowLeft } from "lucide-react"

interface OtpFormProps {
  phone: string
  onSuccess: () => void
  onBack: () => void
}

export default function OtpForm({ phone, onSuccess, onBack }: OtpFormProps) {
  const locale = useLocale()
  const { t } = getTranslator(locale)

  const {
    setValue,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<OtpFormData>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp: "",
    },
  })

  const otp = watch("otp")

  const onSubmit = async (values: OtpFormData) => {
    console.log("OTP submitted:", values.otp)
    console.log("Phone:", phone)

    onSuccess()
  }

  const handleResendOTP = () => {}

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 w-full">
      <div>
        <p className="text-sm text-center text-gray-600 mb-4">
          {t("login.otpSent")} {phone}
        </p>

        <div dir="ltr" className="flex justify-center">
          <InputOTP
            maxLength={6}
            value={otp}
            onChange={(value) => setValue("otp", value)}
          >
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        </div>

        {errors.otp && (
          <p className="text-[11px] text-red-500 mt-2 text-center">
            {t(errors.otp.message as any)}
          </p>
        )}

        <Button
          type="submit"
          className="w-full disabled:bg-[#EEEEEE] disabled:text-black disabled:border-[#EEEEEE] font-bold mt-4 h-12"
          disabled={isSubmitting || !otp || otp.length !== 6}
        >
          {t("login.continue")}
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
            {t("login.resendOtp")}
          </button>
        </div>
      </div>
    </form>
  )
}
