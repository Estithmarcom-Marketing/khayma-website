import { getSingleProduct } from "@/lib/apis/products"
import ProductDetailsClient from "./_components/product-details-client"

type ProductDetailsPageProps = {
  params: Promise<{ slug: string }>
}

export default async function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  const { slug } = await params
  const product = await getSingleProduct(slug)
  return (
    <div className="container">
      <ProductDetailsClient product={product} />
    </div>
  )
}
