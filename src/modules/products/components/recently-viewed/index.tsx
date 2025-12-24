"use client"

import { useEffect, useState } from "react"
import { listProducts } from "@lib/data/products"
import { getRegion } from "@lib/data/regions"
import { HttpTypes } from "@medusajs/types"
import ProductPreview from "@modules/products/components/product-preview"
import { Heading } from "@medusajs/ui"
import { useParams } from "next/navigation"

export default function RecentlyViewedProducts() {
  const [products, setProducts] = useState<HttpTypes.StoreProduct[]>([])
  const [region, setRegion] = useState<HttpTypes.StoreRegion | null>(null)
  const params = useParams()
  const countryCode = params.countryCode as string

  useEffect(() => {
    const fetchRecent = async () => {
      const saved = localStorage.getItem("suprameds_recent")
      if (!saved) return

      const recentIds: string[] = JSON.parse(saved)
      if (recentIds.length === 0) return

      const reg = await getRegion(countryCode)
      if (!reg) return
      setRegion(reg)

      const { response } = await listProducts({
        regionId: reg.id,
        queryParams: { id: recentIds.slice(0, 5) }, // Fetch top 5
      })

      // Sort by order in recentIds
      const sorted = response.products.sort((a, b) => {
        return recentIds.indexOf(a.id) - recentIds.indexOf(b.id)
      })

      setProducts(sorted)
    }

    fetchRecent()
  }, [countryCode])

  if (products.length === 0 || !region) return null

  return (
    <div className="flex flex-col gap-y-6 mt-16 mb-16">
      <Heading level="h2" className="text-2xl font-bold text-foreground">
        Recently Viewed
      </Heading>
      <div className="grid grid-cols-2 small:grid-cols-3 medium:grid-cols-4 large:grid-cols-5 gap-x-6 gap-y-8">
        {products.map((p) => (
          <ProductPreview key={p.id} product={p} region={region} />
        ))}
      </div>
    </div>
  )
}
