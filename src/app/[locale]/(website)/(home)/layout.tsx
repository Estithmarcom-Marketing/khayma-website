import { LocaleType } from "@/lib/types/locale"
import NavBar from "./_components/nav-bar"

interface HomeLayoutProps {
  children: React.ReactNode
  params: Promise<{ locale: LocaleType }>
}

export default async function HomeLayout({ children, params }: HomeLayoutProps) {
  const { locale } = await params

  return (
    <>
      <NavBar />
      <main className="flex-1">
        {children}
      </main>
    </>
  )
}