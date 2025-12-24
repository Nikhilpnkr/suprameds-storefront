import { HttpTypes } from "@medusajs/types"

type StructuredDataProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
}

const StructuredData = ({ product, region }: StructuredDataProps) => {
  const currencyCode = region.currency_code.toUpperCase()
  
  // Find lowest price
  const lowPrice = product.variants?.reduce((min, variant) => {
    const price = variant.calculated_price?.calculated_amount || 0
    return price < min ? price : min
  }, Infinity) || 0

  // Find highest price
  const highPrice = product.variants?.reduce((max, variant) => {
    const price = variant.calculated_price?.calculated_amount || 0
    return price > max ? price : max
  }, 0) || 0

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.title,
    "image": product.thumbnail,
    "description": product.description,
    "sku": product.variants?.[0]?.sku || product.id,
    "brand": {
      "@type": "Brand",
      "name": (product as any).vendor || "Suprameds"
    },
    "offers": {
      "@type": "AggregateOffer",
      "url": `https://suprameds.com/products/${product.handle}`,
      "priceCurrency": currencyCode,
      "lowPrice": lowPrice,
      "highPrice": highPrice,
      "offerCount": product.variants?.length || 0,
      "availability": "https://schema.org/InStock"
    }
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}

export default StructuredData
