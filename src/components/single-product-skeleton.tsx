import Skeleton from "react-loading-skeleton"
import { Button } from "./ui/button"

export default function SingleProductSkeleton() {
  return (
    <div className="relative group p-4 border rounded-md">
      <div className="w-full aspect-square">
        <Skeleton className="w-full h-full" />
      </div>
      <Skeleton className="w-[20%]! rounded-full! h-5.5 my-2" />
      <Skeleton className="w-[80%]! h-5 mt-2" />
      <Skeleton className="w-[50%]! h-7 mt-1" />
      <Skeleton className="w-full mt-4 h-12" />
    </div>
  )
}
