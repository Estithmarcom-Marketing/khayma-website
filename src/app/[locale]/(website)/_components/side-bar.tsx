"use client"

import { useState } from "react"
import Link from "next/link"
import { Avatar, AvatarImage } from "@/components/ui/avatar"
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
import { useQuery } from "@tanstack/react-query"
import { getUserClient } from "@/lib/apis/authClient"
import useAxios from "@/hooks/use-axios"

export default function WebsiteSideBar({
  navigation,
}: {
  navigation: NavigationType[]
}) {
  const locale = useLocale()
  const { t } = getTranslator(locale)
  const [isOpen, setIsOpen] = useState(false)
  const Axios = useAxios()

  const { data: user } = useQuery({
    queryKey: ["currentUser"],
    queryFn: () => getUserClient(Axios),
    staleTime: Infinity,
    gcTime: Infinity,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  })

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
            {user?.image ? (
              <Avatar className="w-12 h-12">
                <AvatarImage src={user?.image as any} alt={user?.name} />
              </Avatar>
            ) : (
              <div className="h-12 w-12 rounded-full bg-(--main-light-color) flex items-center justify-center text-(--main-color) font-semibold text-lg">
                {(() => {
                  if (!user?.name) return "G"

                  const parts = user.name.trim().split(" ")

                  const first = parts[0]?.[0]?.toUpperCase() ?? ""
                  const second = parts[1]?.[0]?.toUpperCase() ?? ""

                  return first + second || "G"
                })()}
              </div>
            )}

            <div>
              <h1 className="font-bold">
                {t("sidebar.greeting")}{" "}
                <span>{user ? user.name : t("sidebar.guest")}</span>
              </h1>
              {user && <p className="text-sm text-[#666]">+{user.phone}</p>}
            </div>
          </div>
        </SidebarHeader>

        <SidebarContent className="px-2">
          <SidebarGroup>
            <SidebarGroupLabel>{t("sidebar.navigation")}</SidebarGroupLabel>

            <SidebarGroupContent>
              <SidebarMenu>
                {navigation.map((item) => (
                  <SidebarMenuItem
                    key={item.title}
                    onClick={() => setIsOpen(false)}
                  >
                    <SidebarMenuButton asChild>
                      <Link
                        className="py-5 flex gap-2 items-center"
                        href={item.url}
                      >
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
          {!user && (
            <Link
              className="block bg-(--main-color) text-center font-bold text-white rounded-sm py-2"
              href="/login"
            >
              {t("sidebar.login")}
            </Link>
          )}
        </SidebarContent>
      </Sidebar>
    </>
  )
}
