import "@/app/globals.css"
import React from "react"
import { ClientLayoutHome } from "./_components/client-layout"
import NavBar from "./_components/nav-bar"
import Footer from "./_components/footer"

export default async function LocaleLayout({
  children,
}: {
  children: React.ReactNode
}) {

  return (
    <ClientLayoutHome>
      <NavBar />
      <div className="pb-10">{children}</div>
      <Footer />
    </ClientLayoutHome>
  )
}
