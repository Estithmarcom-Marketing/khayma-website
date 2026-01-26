import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n";
import AccountClient from "./_components/account-client";

export default function ShopPage(){
  return(
    <div className="container">
      <AccountClient />
    </div>
  )
}