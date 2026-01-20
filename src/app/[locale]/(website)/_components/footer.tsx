"use client"

import logoImg from "@/assets/alkhimah-logo-1.png"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Twitter,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function Footer() {
  const locale = useLocale()
  const { t } = getTranslator(locale)
  return (
    <div className="bg-[#F6F6F6] mt-10 py-10">
      <div className="container">
        <ul className="flex flex-wrap gap-x-5 gap-y-10 flex-col lg:flex-row justify-between">
          <li className="w-90 space-y-5">
            <Image src={logoImg} alt={`لوجو الخيمة`} width={200} />
            <p className="text-[#666] text-[14px]">{t("footer.desc")}</p>
            <ul className="flex gap-2">
              <li>
                <Link
                  className="p-1 border border-black rounded-full block"
                  href={`/`}
                >
                  <Facebook size={16} />
                </Link>
              </li>

              <li>
                <Link
                  className="p-1 border border-black rounded-full block"
                  href={`/`}
                >
                  <Twitter size={16} />
                </Link>
              </li>

              <li>
                <Link
                  className="p-1 border border-black rounded-full block"
                  href={`/`}
                >
                  <Instagram size={16} />
                </Link>
              </li>

              <li>
                <Link
                  className="p-1 border border-black rounded-full block"
                  href={`/`}
                >
                  <Linkedin size={16} />
                </Link>
              </li>
            </ul>
          </li>

          <li>
            <p className="font-bold mb-2">تسوق معنا</p>
            <ul className="space-y-2">
              <li className="flex flex-col">
                <Link className="text-[#666] hover:underline" href={`/`}>
                  حسابك
                </Link>
              </li>
              <li>
                <Link className="text-[#666] hover:underline" href={`/`}>
                  مشترياتك
                </Link>
              </li>
            </ul>
          </li>

          <li>
            <p className="font-bold mb-2">روابط مهمة</p>
            <ul className="space-y-2">
              <li className="flex flex-col">
                <Link className="text-[#666] hover:underline" href={`/`}>
                  سياسة الخصوصية
                </Link>
              </li>
              <li>
                <Link className="text-[#666] hover:underline" href={`/`}>
                  سياسة الاسترجاع
                </Link>
              </li>
              <li>
                <Link className="text-[#666] hover:underline" href={`/`}>
                  الرقم الضريبي
                </Link>
              </li>
            </ul>
          </li>

          <li>
            <p className="font-bold mb-2">تواصل معنا</p>
            <ul className="space-y-2">
              <li className="flex flex-col">
                <Link
                  className="text-[#666] hover:underline flex gap-2 items-center"
                  href={`/`}
                >
                  <Phone size={18} /> <span>9897981242374</span>
                </Link>
              </li>
              <li>
                <Link
                  className="text-[#666] hover:underline flex gap-2 items-center"
                  href={`mailto:info@alkhima`}
                >
                  <Mail size={18} /> <span>info@alkhima</span>
                </Link>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  )
}
