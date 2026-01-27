import { getSingleProduct } from "@/lib/apis/products"
import ProductDetailsClient from "./_components/product-details-client"

type ProductDetailsPageProps = {
  params: Promise<{ id: number }>
}

export default async function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  const { id } = await params
  const product = await getSingleProduct(id)
  return (
    <div className="container">
      <ProductDetailsClient product={product} />
    </div>
  )
}
