"use client"

import SpecialBreadCrumb from "@/components/bread-crumb-component"
import Flag_AR from "@/components/flags/flag_ar"
import SpecialHeader from "@/components/special-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import useAxios from "@/hooks/use-axios"
import { useLocale } from "@/hooks/use-locale"
import { getUserClient } from "@/lib/apis/authClient"
import { getTranslator } from "@/lib/i18n"
import { useQuery } from "@tanstack/react-query"
import { Home, Plus } from "lucide-react"
import Skeleton from "react-loading-skeleton"
import { useState } from "react"
import AddressDialog from "./address-dialog"
import { getAddresses } from "@/lib/apis/address"
import ProfileImage from "./profile-image"

export default function AccountClient() {
  const code = process.env.NEXT_PUBLIC_CODE
  const locale = useLocale()
  const { t } = getTranslator(locale)
  const Axios = useAxios()

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [dialogMode, setDialogMode] = useState<"create" | "edit">("create")
  const [selectedAddress, setSelectedAddress] = useState<any>(null)

  const { data: user, isLoading: isLoadingUser } = useQuery({
    queryKey: ["currentUser"],
    queryFn: () => getUserClient(Axios),
    staleTime: 5 * 60 * 1000,
    retry: false,
  })

  const { data: addresses, isLoading: isLoadingAddresses } = useQuery({
    queryKey: ["currentUser", "addresses"],
    queryFn: () => getAddresses(Axios),
    staleTime: 5 * 60 * 1000,
    retry: false,
    enabled: !!user,
  })

  const handleAddNewAddress = () => {
    setDialogMode("create")
    setSelectedAddress(null)
    setIsDialogOpen(true)
  }

  const handleEditAddress = (address: any) => {
    setDialogMode("edit")
    setSelectedAddress(address)
    setIsDialogOpen(true)
  }

  return (
    <>
      <SpecialBreadCrumb locale={locale} />
      <SpecialHeader size="large" title={t("account.title")} />

      {isLoadingAddresses || isLoadingUser ? (
        <Skeleton className="w-full! h-100" />
      ) : (
        <>
          <section className="bg-[#F8F8F8] py-8 px-4 rounded-md">
            <h2 className="text-[#818181] font-bold mb-10">
              {t("account.info.title")}
            </h2>
            <div>
              {/* Profile Image */}
              <div className="mb-10">
                <ProfileImage currentImage={user?.image} />
              </div>

              <div className="flex flex-col md:flex-row gap-x-2 gap-y-10">
                <div className="md:w-1/2">
                  <label
                    className="text-[#818181] mb-2 block text-sm"
                    htmlFor="name"
                  >
                    {t("account.info.name")}
                  </label>
                  <Input
                    id="name"
                    type="text"
                    className="w-full bg-white"
                    placeholder={t("account.info.name.placeholder")}
                  />
                </div>
                <div className="md:w-1/2">
                  <label
                    className="text-[#818181] mb-2 block text-sm"
                    htmlFor="name"
                  >
                    {t("account.info.phone")}
                  </label>
                  <div className="relative">
                    <Input
                      type="number"
                      inputMode="numeric"
                      className="w-full bg-white pe-20"
                      placeholder={t("login.phonePlaceholder")}
                    />
                    <div className="absolute end-4 top-1/2 -translate-y-1/2">
                      <div className="flex gap-2 items-center">
                        <span className="font-bold text-sm text-[#666]">
                          +{code}
                        </span>
                        <Flag_AR size={20} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <Button className="mt-10" type="button">
                {t("account.info.button")}
              </Button>
            </div>
          </section>

          <section className="bg-[#F8F8F8] mt-10 py-10 px-6 rounded-md">
            <h2 className="text-[#818181] font-bold mb-10">
              {t("account.addresses.title")}
            </h2>
            <div className="flex flex-wrap items-center text-[#666] gap-4">
              {addresses?.map((el, index) => (
                <button
                  className="bg-white cursor-pointer border border-white text-start p-4 flex items-center gap-6 rounded-md hover:border-gray-300 transition-colors"
                  key={index}
                  onClick={() => handleEditAddress(el)}
                >
                  <div className="p-3 border border-[#666] rounded-full">
                    <Home size={25} />
                  </div>
                  <div>
                    <p className="text-[12px]">{el.name}</p>
                    <p className="text-[#B1B1B1] text-sm">{el.value}</p>
                  </div>
                </button>
              ))}
              <button 
                className="cursor-pointer border border-dashed border-black text-start p-4 flex items-center gap-2 text-sm rounded-md hover:bg-gray-50 transition-colors"
                onClick={handleAddNewAddress}
              >
                <Plus />
                <p className="font-bold">{t("account.addresses.addNew")}</p>
              </button>
            </div>
          </section>
        </>
      )}

      <AddressDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        mode={dialogMode}
        address={selectedAddress}
      />
    </>
  )
}