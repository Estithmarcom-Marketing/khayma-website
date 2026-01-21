"use client"

import { useState } from "react"
import LoginForm from "./login-form"
import OtpForm from "./otp-form"

export default function LoginClient() {
  const [step, setStep] = useState<"phone" | "otp">("phone")
  const [phone, setPhone] = useState("")

  const handlePhoneSent = (phoneNumber: string) => {
    setPhone(phoneNumber)
    setStep("otp")
  }

  const handleBackToPhone = () => {
    setStep("phone")
  }

  return (
    <>
      {step === "phone" && <LoginForm onSuccess={handlePhoneSent} />}
      {step === "otp" && (
        <OtpForm 
          phone={phone} 
          onBack={handleBackToPhone}
        />
      )}
    </>
  )
}