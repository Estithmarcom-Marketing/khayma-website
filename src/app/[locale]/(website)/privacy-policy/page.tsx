import { QueryClient } from "@tanstack/react-query"
import PrivatePolicyClient from "./_components/privacy-policy-client"
import { getPrivacyPolicy } from "@/lib/apis/static";

export default async function PrivatePolicyPage() {

  const queryClient = new QueryClient();

  const page = await queryClient.fetchQuery({
    queryKey: ["static"],
    queryFn: () => getPrivacyPolicy(),
  })
  return (
    <>
      <PrivatePolicyClient page={page} />
    </>
  )
}
