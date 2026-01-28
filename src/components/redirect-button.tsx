"use client"

import { useRouter } from "next/navigation"
import { ReactNode } from "react"

interface RedirectButtonProps {
  href: string
  className?: string
  children: ReactNode
}

export function RedirectButton({ href, className, children }: RedirectButtonProps) {
  const router = useRouter()
  
  const handleClick = () => {
    router.replace(href)
  }
  
  return (
    <button onClick={handleClick} className={className}>
      {children}
    </button>
  )
}