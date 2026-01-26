import NavBar from "./_components/nav-bar"
import { ClientLayoutHome } from "./_components/client-layout"
import Footer from "./_components/footer"
import { getUserServer } from "@/lib/apis/auth"

interface HomeLayoutProps {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export default async function HomeLayout({
  children,
  params,
}: HomeLayoutProps) {
  const { locale } = await params

  return (
    <>
      <ClientLayoutHome>
        <NavBar />
        <main className="flex-1 pb-10">{children}</main>
        <Footer />
      </ClientLayoutHome>
    </>
  )
}
