import { listProducts } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"
import { Text, Heading } from "@medusajs/ui"

import InteractiveLink from "@modules/common/components/interactive-link"
import ProductPreview from "@modules/products/components/product-preview"

export default async function ProductRail({
  collection,
  region,
}: {
  collection: HttpTypes.StoreCollection
  region: HttpTypes.StoreRegion
}) {
  const {
    response: { products: pricedProducts },
  } = await listProducts({
    regionId: region.id,
    queryParams: {
      collection_id: collection.id,
      fields: "*variants.calculated_price,pharma_product.is_prescription_required",
    },
  })

  if (!pricedProducts) {
    return null
  }

  return (
    <div className="content-container py-12 small:py-24">
      <div className="flex justify-between items-end mb-8 pb-4 border-b border-ui-border-base">
        <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
                <div className="w-1 h-6 bg-primary rounded-full" />
                <Heading level="h2" className="text-2xl small:text-3xl font-black text-foreground">
                    {collection.title}
                </Heading>
            </div>
            <Text className="text-muted-foreground dark:text-foreground/60 text-small-regular transition-colors">
                Explore our curated selection of {collection.title.toLowerCase()} for your healthcare needs.
            </Text>
        </div>
        <div className="text-primary hover:text-primary-hover font-medium">
          <InteractiveLink href={`/collections/${collection.handle}`}>
            View all {collection.title}
          </InteractiveLink>
        </div>
      </div>
      <ul className="grid grid-cols-2 xsmall:grid-cols-3 small:grid-cols-4 large:grid-cols-5 gap-x-4 gap-y-8 small:gap-y-12">
        {pricedProducts &&
          pricedProducts.map((product) => (
            <li key={product.id}>
              <ProductPreview product={product} region={region} />
            </li>
          ))}
      </ul>
    </div>
  )
}
