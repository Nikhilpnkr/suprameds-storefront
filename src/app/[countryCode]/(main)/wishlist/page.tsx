import { Heading, Text } from "@medusajs/ui"
import ProductPreview from "@modules/products/components/product-preview"
import { listProducts } from "@lib/data/products"
import { retrieveWishlist } from "@lib/data/wishlist"
import { getRegion } from "@lib/data/regions"
import { notFound } from "next/navigation"

export default async function WishlistPage({
  params,
}: {
  params: Promise<{ countryCode: string }>
}) {
  const { countryCode } = await params
  const region = await getRegion(countryCode)

  if (!region) {
    return notFound()
  }

  let products: any[] = []
  
  try {
    const res = await retrieveWishlist() as any
    const wishlist = res.wishlist
    
    if (wishlist?.items?.length) {
      const variantIds = wishlist.items.map((i: any) => i.variant_id)
      
      if (variantIds.length) {
        const { response } = await listProducts({
          countryCode,
          queryParams: { limit: 100 }
        })
        
         if (response.products) {
            products = response.products.filter(p => 
              p.variants?.some(v => variantIds.includes(v.id))
            )
        }
      }
    }
  } catch (e) {
    console.error("Failed to fetch wishlist data", e)
  }

  if (!products.length) {
    return (
      <div className="py-12 bg-muted/20 min-h-screen">
        <div className="content-container">
           <div className="flex flex-col gap-y-8">
             <Heading level="h1" className="text-3xl font-bold">My Wishlist</Heading>
             <div className="flex flex-col items-center justify-center py-32 bg-white rounded-2xl border border-dashed border-border/60">
                <Text className="text-muted-foreground text-lg mb-4">Your wishlist is empty</Text>
                <Text className="text-sm text-muted-foreground/60 mb-8">Start adding your favorite health and wellness products</Text>
                <a href={`/${countryCode}/store`} className="px-8 py-3 bg-[#2AB1AF] text-white rounded-xl font-bold hover:bg-[#2AB1AF]/90 transition-all">
                  Explore Products
                </a>
              </div>
           </div>
        </div>
      </div>
    )
  }

  return (
    <div className="py-12 bg-muted/20 min-h-screen">
      <div className="content-container">
        <div className="flex flex-col gap-y-8">
          <div className="flex flex-col gap-y-2">
            <Heading level="h1" className="text-3xl font-bold">My Wishlist</Heading>
            <Text className="text-muted-foreground">
              {products.length} {products.length === 1 ? "item" : "items"} saved for later
            </Text>
          </div>

          <div className="grid grid-cols-2 small:grid-cols-3 medium:grid-cols-4 large:grid-cols-5 gap-6">
            {products.map((p) => (
              <ProductPreview key={p.id} product={p} region={region} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
