import React from "react"
import { Text } from "@medusajs/ui"

interface ProductFactBoxProps {
  product: any // Using any for brevity, should use HttpTypes.StoreProduct
}

const ProductFactBox: React.FC<ProductFactBoxProps> = ({ product }) => {
  // Extract pharma data from metadata or links if available
  const pharmaData = product.metadata?.pharma_data || {}
  
  const facts = [
    { label: "Composition", value: pharmaData.composition || "Standard Formulation" },
    { label: "Manufacturer", value: pharmaData.manufacturer || product.vendor || "Certified Pharma Division" },
    { label: "Storage", value: pharmaData.storage || "Store in cool & dry place" },
    { label: "Habit Forming", value: pharmaData.is_habit_forming ? "Yes" : "No" },
    { label: "Execution Type", value: pharmaData.consumption_type || "Oral / Topical" },
  ]

  return (
    <div className="bg-card border border-border rounded-lg p-6 my-8">
      <Text className="text-large-semi mb-4 text-foreground">Product Fact Box</Text>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {facts.map((fact) => (
          <div key={fact.label} className="flex flex-col border-b border-border/50 pb-2">
            <Text className="text-xsmall-regular text-muted-foreground uppercase tracking-wider">
              {fact.label}
            </Text>
            <Text className="text-base-semi text-foreground">
              {fact.value}
            </Text>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProductFactBox
