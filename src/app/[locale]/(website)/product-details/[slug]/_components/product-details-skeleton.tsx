import Skeleton from "react-loading-skeleton"
import "react-loading-skeleton/dist/skeleton.css"

export default function ProductDetailsSkeleton() {
  return (
    <div className="py-10 flex flex-col md:flex-row gap-20">
      {/* Image Gallery Section */}
      <div className="max-w-2xl">
        {/* Main Image */}
        <div className="mb-4 relative aspect-square w-full md:w-100 overflow-hidden rounded-md">
          <Skeleton className="w-full h-full" />
        </div>

        {/* Thumbnail Swiper */}
        <div className="flex gap-2 max-w-100">
          {[...Array(4)].map((_, index) => (
            <div key={index} className="w-full aspect-square max-w-30">
              <Skeleton className="w-full h-full" />
            </div>
          ))}
        </div>
      </div>

      {/* Product Details Section */}
      <div className="flex-1">
        {/* Product Title */}
        <h1 className="text-2xl font-bold">
          <Skeleton width={300} />
        </h1>

        {/* Product Description */}
        <div className="py-4 text-sm text-[#666]">
          <Skeleton count={3} />
        </div>

        {/* Price Section */}
        <div className="py-4">
          <div className="flex items-center gap-3">
            <Skeleton width={120} height={32} />
            <Skeleton width={80} height={24} />
          </div>
        </div>

        {/* Sizes Section */}
        <div className="py-4">
          <h4 className="text-sm text-[#666] mb-2">
            <Skeleton width={50} />
          </h4>
          <ul className="flex flex-wrap gap-2">
            {[...Array(5)].map((_, index) => (
              <li key={index}>
                <Skeleton width={60} height={32} />
              </li>
            ))}
          </ul>
        </div>

        {/* Colors Section */}
        <div className="py-4">
          <h4 className="text-sm mb-2 text-[#666]">
            <Skeleton width={50} />
          </h4>
          <ul className="flex flex-wrap gap-4">
            {[...Array(6)].map((_, index) => (
              <li key={index}>
                <Skeleton circle width={32} height={32} />
              </li>
            ))}
          </ul>
        </div>

        {/* Add to Cart Button */}
        <Skeleton width={200} height={48} className="rounded" />

        {/* Payment Methods */}
        <div className="py-4">
          <div className="p-2 bg-[#F7F7F7]">
            <Skeleton height={40} />
          </div>
        </div>

        {/* SKU and Stock Info */}
        <div className="mt-2 text-[12px] text-[#666]">
          <Skeleton width={150} />
        </div>
      </div>
    </div>
  )
}