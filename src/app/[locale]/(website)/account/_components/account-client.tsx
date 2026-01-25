import SpecialBreadCrumb from "@/components/bread-crumb-component"
import Flag_AR from "@/components/flags/flag_ar"
import SpecialHeader from "@/components/special-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"
import { Home, Plus } from "lucide-react"

export default function AccountClient() {
  const code = "+20"
  const locale = useLocale()
  const { t } = getTranslator(locale)

  const addresses = [
    {
      governorate: "Cairo",
      city: "Nasr City",
      area: "5th Settlement",
      street: "Street 123",
      building: "Building 45",
    },
    {
      governorate: "Cairo",
      city: "Nasr City",
      area: "5th Settlement",
      street: "Street 123",
      building: "Building 45",
    },
  ]

  return (
    <>
      <SpecialBreadCrumb locale={locale} />
      <SpecialHeader size="large" title={t("account.title")} />

      <section className="bg-[#F8F8F8] py-8 px-4 rounded-md">
        <h2 className="text-[#818181] font-bold mb-10">
          {t("account.info.title")}
        </h2>
        <form>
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
                      {code}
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
        </form>
      </section>

      <section className="bg-[#F8F8F8] mt-10 py-10 px-6 rounded-md">
        <h2 className="text-[#818181] font-bold mb-10">
          {t("account.addresses.title")}
        </h2>
        <div className="flex flex-wrap items-center text-[#666] gap-4">
          {addresses.map((el, index) => (
            <button
              className="bg-white cursor-pointer border border-white text-start p-4 flex items-center gap-6 rounded-md"
              key={index}
            >
              <div className="p-3 border border-[#666] rounded-full">
                <Home size={25} />
              </div>
              <div>
                <p className="text-[12px]">{t("account.addresses.home")}</p>
                <p className="text-[#B1B1B1] text-sm">
                  {el.governorate}, {el.city}, {el.area}, {el.street},{" "}
                  {el.building}
                </p>
              </div>
            </button>
          ))}
          <button className="cursor-pointer border border-dashed border-black text-start p-4 flex items-center gap-2 text-sm rounded-md">
            <Plus />
            <p className="font-bold">{t("account.addresses.addNew")}</p>
          </button>
        </div>
      </section>
    </>
  )
}
