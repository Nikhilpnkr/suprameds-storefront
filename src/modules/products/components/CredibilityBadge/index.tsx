// src/modules/products/components/CredibilityBadge/index.tsx
import React from "react"

interface Props {
  manufacturer?: string
  marketer?: string
}

export const CredibilityBadge: React.FC<Props> = ({ manufacturer, marketer }) => {
  const name = marketer || manufacturer || "Manufacturer"
  return (
    <div className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-100 rounded-lg text-blue-800">
      <span className="text-xl">🛡️</span>
      <div className="flex flex-col">
        <span className="font-semibold text-sm">Genuine Product Guarantee</span>
        <span className="text-xs">Sourced directly from {name}.</span>
      </div>
    </div>
  )
}

export default CredibilityBadge
