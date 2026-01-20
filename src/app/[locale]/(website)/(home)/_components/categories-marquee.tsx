import { Tent } from "lucide-react"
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
      title: "خيمة",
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
      >
        {categories.map((category, index) => (
          <div className="flex flex-col gap-2 mx-15 items-center" key={index}>
            <div
              className="rounded-full bg-(--main-color) gap-2 px-6 py-6 shadow-sm"
            >
              <category.icon size={30} className="text-white" />
            </div>
            <span className="font-medium text-sm text-[#666]">{category.title}</span>
          </div>
        ))}
      </Marquee>
    </div>
  )
}
