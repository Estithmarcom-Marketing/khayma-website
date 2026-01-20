import Image from "next/image"
import swiper1 from "@/assets/swiper1.jpg"
import swiper2 from "@/assets/swiper2.jpg"

export default function BannersSwiper() {
  return (
    <div className="flex flex-col md:flex-row gap-4">
      <div className="w-full md:w-[59.7666%]">
        <Image 
          src={swiper1} 
          alt="Banner 1"
          className="w-full h-auto"
        />
      </div>
      <div className="w-full md:w-1/3">
        <Image 
          src={swiper2} 
          alt="Banner 2"
          className="w-full h-auto"
        />
      </div>
    </div>
  )
}