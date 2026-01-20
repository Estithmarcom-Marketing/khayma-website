import { Tent } from "lucide-react"
import Link from "next/link"
import Marquee from "react-fast-marquee"

export default function CategoriesMarquee() {
  const categories = [
    {
      title: "خيمة",
      icon: Tent,
    },
    {
      title: "خيمة",
      icon: Tent,
    },
    {
      title: "خيمة",
      icon: Tent,
    },
    {
      title: "خيمة",
      icon: Tent,
    },
    {
      title: "خيمة",
      icon: Tent,
    },
    {
      title: "خيمة",
      icon: Tent,
    },
    {
      title: "خيمة",
      icon: Tent,
    },
    {
      title: "test",
      icon: Tent,
    },
  ]

  return (
    <div className="relative w-full">
      <Marquee
        pauseOnHover={true}
        speed={40}
        gradient={true}
        gradientColor="white"
        gradientWidth={100}
        autoFill
      >
        {categories.map((category, index) => (
          <Link href={``} className="flex flex-col gap-2 mx-16 items-center" key={index}>
            <div
              className="rounded-full bg-(--main-color) gap-2 px-6 py-6 shadow-sm"
            >
              <category.icon size={30} className="text-white" />
            </div>
            <span className="font-medium text-sm text-[#666]">{category.title}</span>
          </Link>
        ))}
      </Marquee>
    </div>
  )
}
