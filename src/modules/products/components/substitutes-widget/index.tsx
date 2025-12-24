

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "../thumbnail"
import { Text, Heading, Container } from "@medusajs/ui"

export default async function SubstitutesWidget({ 
  genericName, 
  currentProductId 
}: { 
  genericName: string
  currentProductId: string 
}) {
  if (!genericName) return null

  const baseUrl = process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || "http://localhost:9000"
  
  try {
    const res = await fetch(
      `${baseUrl}/store/pharma/substitutes?generic_name=${encodeURIComponent(genericName)}&current_product_id=${currentProductId}`,
      { next: { tags: ['pharma-substitutes'] }, cache: 'no-store' }
    )
    
    if (!res.ok) return null
    
    const { substitutes } = await res.json()
    
    if (!substitutes || substitutes.length === 0) return null

    return (
      <div className="flex flex-col gap-y-4 mt-8">
        <div className="flex items-center gap-x-2">
            <span className="text-xl">💰</span>
            <div>
                <Heading level="h3" className="text-md font-bold text-ui-fg-base">
                    Smart Substitutes
                </Heading>
                <Text className="text-small-regular text-ui-fg-subtle">
                    Same composition ({genericName}), better value.
                </Text>
            </div>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {substitutes.map((product: any) => (
            <LocalizedClientLink
              href={`/products/${product.handle}`}
              key={product.id}
              className="group block"
            >
              <Container className="p-3 h-full flex flex-col gap-2 hover:shadow-elevation-card-hover transition-shadow">
                 <div className="aspect-[4/3] relative w-full overflow-hidden rounded-md bg-ui-bg-subtle">
                    {product.thumbnail ? (
                        <img 
                            src={product.thumbnail} 
                            alt={product.title} 
                            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-ui-fg-muted bg-ui-bg-base">
                           💊
                        </div>
                    )}
                 </div>
                 
                 <div>
                    <Text className="font-semibold text-small-regular line-clamp-1 group-hover:text-ui-fg-interactive">
                        {product.title}
                    </Text>
                    <Text className="text-xsmall-regular text-ui-fg-muted mb-1">
                        {product.brand_name || "Unknown Brand"}
                    </Text>
                    
                    {product.price && (
                        <div className="flex items-center gap-2">
                            <Text className="font-bold text-ui-fg-base">
                                {new Intl.NumberFormat('en-IN', { style: 'currency', currency: product.currency_code }).format(product.price / 100)}
                            </Text>
                        </div>
                    )}
                 </div>
              </Container>
            </LocalizedClientLink>
          ))}
        </div>
      </div>
    )
  } catch (err) {
    console.error("Error loading substitutes:", err)
    return null
  }
}
