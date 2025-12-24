import { clx } from "@medusajs/ui"

import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"

export default function ProductPrice({
  product,
  variant,
}: {
  product: HttpTypes.StoreProduct
  variant?: HttpTypes.StoreProductVariant
}) {
  const { cheapestPrice, variantPrice } = getProductPrice({
    product,
    variantId: variant?.id,
  })

  const selectedPrice = variant ? variantPrice : cheapestPrice

  if (!selectedPrice) {
    return <div className="block w-32 h-9 bg-gray-100 animate-pulse" />
  }

  return (
    <div className="flex flex-col gap-y-1">
      <div className="flex items-baseline gap-x-2">
        <span
          className={clx("text-2xl-semi text-foreground", {
            "text-[#2AB1AF]": selectedPrice.price_type === "sale",
          })}
        >
          {selectedPrice.calculated_price}
        </span>
        {selectedPrice.price_type === "sale" && (
          <span className="text-base-regular line-through text-muted-foreground">
            {selectedPrice.original_price}
          </span>
        )}
        {selectedPrice.price_type === "sale" && (
          <span className="bg-discount text-discount-foreground text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
            {selectedPrice.percentage_diff}% OFF
          </span>
        )}
      </div>
      <div className="flex items-center gap-x-1 text-xsmall-regular text-muted-foreground uppercase tracking-wider font-bold">
        <span>Inclusive of all taxes</span>
        {(product.metadata?.pharma_data as any)?.gst_percent && (
          <span>(incl. {(product.metadata?.pharma_data as any).gst_percent}% GST)</span>
        )}
      </div>
    </div>
  )
}
