import { Text } from "@medusajs/ui"
import { listProducts } from "@lib/data/products"
import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "../thumbnail"
import PreviewPrice from "./price"
import WishlistButton from "@modules/common/components/WishlistButton"

import QuickAddButton from "./quick-add-button"

export default function ProductPreview({
  product,
  isFeatured,
  region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  region: HttpTypes.StoreRegion
}) {
  // const pricedProduct = await listProducts({
  //   regionId: region.id,
  //   queryParams: { id: [product.id!] },
  // }).then(({ response }) => response.products[0])

  // if (!pricedProduct) {
  //   return null
  // }

  const { cheapestPrice } = getProductPrice({
    product,
  })

  return (
    <LocalizedClientLink href={`/products/${product.handle}`} className="group">
      <div 
        data-testid="product-wrapper" 
        className="flex flex-col h-full bg-card rounded-xl border border-border/40 hover:border-primary/20 hover:shadow-lg transition-all duration-300 p-3"
      >
        <div className="relative w-full aspect-square mb-3 bg-white rounded-lg p-2">
            <Thumbnail
              thumbnail={product.thumbnail}
              images={product.images}
              size="full"
            />
            <div className="absolute top-2 right-2 z-20">
              <WishlistButton productId={product.id!} className="w-8 h-8 shadow-sm" />
            </div>
            {(product as any).pharma_product?.is_prescription_required && (
               <div className="absolute top-2 left-2 z-10">
                  <span className="bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-400 text-[9px] font-bold px-1.5 py-0.5 rounded border border-orange-200 dark:border-orange-800 uppercase">
                    Rx
                  </span>
               </div>
            )}
          </div>
        
        <div className="flex flex-col flex-1 gap-y-2">
          <div className="flex flex-col gap-y-1 min-h-[40px]">
            <Text className="text-small-semi text-foreground line-clamp-2 leading-tight" data-testid="product-title">
              {(product as any).title}
            </Text>
            {(product as any).vendor && (
              <Text className="text-[10px] text-muted-foreground dark:text-foreground/40 uppercase tracking-wider">
                {(product as any).vendor}
              </Text>
            )}
          </div>

            <div className="flex items-center justify-between mt-auto pt-2 border-t border-border/40">
              <div className="flex flex-col">
                {cheapestPrice && <PreviewPrice price={cheapestPrice} />}
              </div>
              <QuickAddButton product={product} variants={product.variants ?? []} />
            </div>
        </div>
      </div>
    </LocalizedClientLink>
  )
}
