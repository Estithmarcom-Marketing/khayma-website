"use client"

import { ProductType } from "@/lib/types/product"
import productImg from "@/assets/product.jpg"
import Image from "next/image"
import { useState } from "react"
import ImageGallery from "react-image-gallery"
import "react-image-gallery/styles/css/image-gallery.css"
import { Swiper, SwiperSlide } from "swiper/react"
import { FreeMode } from "swiper/modules"
import "swiper/css"
import "swiper/css/free-mode"
import { RenderElementLocale } from "@/helper/render-element-locale"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"

export default function ProductDetailsClient({
  product,
}: {
  product: ProductType
}) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const locale = useLocale();
  const { t } = getTranslator(locale);

  const images = [productImg, productImg, productImg, productImg, productImg, productImg, productImg]

  const galleryImages = images.map((img) => ({
    original: img.src,
    thumbnail: img.src,
  }))

  return (
    <>
      <div className="py-10 flex gap-20">
        <div className="max-w-2xl">
          <div
            className="mb-4 cursor-pointer overflow-hidden rounded-lg"
            onClick={() => setIsLightboxOpen(true)}
          >
            <Image
              src={images[selectedImage]}
              alt="product-image"
              className="aspect-square object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>

          <Swiper
            slidesPerView={3}
            freeMode={true}
            modules={[FreeMode]}
            className="thumbnail-swiper max-w-75 m-0! select-none"
          >
            {images.map((img, index) => (
              <SwiperSlide key={index}>
                <div
                  className={`w-full aspect-square cursor-pointer max-w-22 rounded-md overflow-hidden border-2 transition-all ${
                    selectedImage === index
                      ? "border-(--main-color) opacity-100"
                      : "border-gray-300 opacity-60 hover:opacity-100"
                  }`}
                  onClick={() => setSelectedImage(index)}
                >
                  <Image
                    src={img}
                    alt={`product-thumbnail-${index}`}
                    className="aspect-square object-cover w-full h-full"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <div>
          <h1 className="text-2xl font-bold">{RenderElementLocale("name", locale, product)}</h1>
          <p className="py-8 text-sm text-[#666]">{RenderElementLocale("description", locale, product)}</p>
        </div>
      </div>

      {isLightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4">
          <button
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-4 right-4 text-white text-4xl font-bold hover:text-gray-300 z-50"
            aria-label="Close"
          >
            ×
          </button>
          <div className="w-full max-w-5xl">
            <ImageGallery
              items={galleryImages}
              startIndex={selectedImage}
              showPlayButton={false}
              showFullscreenButton={true}
              showThumbnails={true}
              thumbnailPosition="bottom"
            />
          </div>
        </div>
      )}
    </>
  )
}