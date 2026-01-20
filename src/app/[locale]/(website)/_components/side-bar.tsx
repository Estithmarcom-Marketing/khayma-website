"use client"

import { useState } from "react"
import Link from "next/link"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarTrigger,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar"

import { useLocale } from "@/hooks/use-locale"
import { LanguageSelector } from "@/components/language-selector"
import { getTranslator } from "@/lib/i18n"
import { NavigationType } from "@/lib/types/navigation"

export default function WebsiteSideBar({navigation}: {navigation: NavigationType[]}) {
  const locale = useLocale()
  const { t } = getTranslator(locale)
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <SidebarTrigger onClick={() => setIsOpen(true)} />

      <Sidebar
        forceMobile
        open={isOpen}
        onOpenChange={setIsOpen}
        side={locale === "en" ? "left" : "right"}
        className="border-e"
      >
        <SidebarHeader>
          <div className="flex gap-4 py-4 px-2">
            <Avatar className="w-16 h-16">
              <AvatarFallback>
                <span className="text-[#707070] font-extrabold">G</span>
              </AvatarFallback>
            </Avatar>

            <div>
              <h1 className="font-bold">{t("sidebar.greeting")}</h1>
              {/* <p className="text-sm text-[#666]">+966 11123 4567</p> */}
            </div>
          </div>
        </SidebarHeader>

        <SidebarContent className="px-2">
          <SidebarGroup>
            <SidebarGroupLabel>
              {t("sidebar.navigation")}
            </SidebarGroupLabel>

            <SidebarGroupContent>
              <SidebarMenu>
                {navigation.map((item) => (
                  <SidebarMenuItem
                    key={item.title}
                    onClick={() => setIsOpen(false)}
                  >
                    <SidebarMenuButton asChild>
                      <Link className="py-5 flex gap-2 items-center" href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <LanguageSelector width="full" />
          <Link className="block bg-(--main-color) text-center font-bold text-white rounded-sm py-2" href="/login">
            {t("sidebar.login")}
          </Link>
        </SidebarContent>
      </Sidebar>
    </>
  )
}