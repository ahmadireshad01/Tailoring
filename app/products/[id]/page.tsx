import { Navigation } from "@/components/navigation"
import { ProductDetails } from "@/components/product-details"
import { RelatedProducts } from "@/components/related-products"
import { Footer } from "@/components/footer"

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-8 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProductDetails productId={params.id} />
          <RelatedProducts />
        </div>
      </div>
      <Footer />
    </main>
  )
}
