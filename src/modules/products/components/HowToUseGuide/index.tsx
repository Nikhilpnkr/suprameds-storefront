// src/modules/products/components/HowToUseGuide/index.tsx
import React from "react"

interface Props {
  usageSteps?: string[] // optional custom steps
}

export const HowToUseGuide: React.FC<Props> = ({ usageSteps }) => {
  const steps = usageSteps ?? [
    "Take with a full glass of water.",
    "Do not exceed the recommended dosage.",
    "Store in a cool, dry place away from direct sunlight.",
    "Consult a doctor if you experience any side effects.",
  ]

  return (
    <div className="p-4 bg-white rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
        <span className="text-xl">📖</span> How to Use
      </h3>
      <ol className="list-decimal list-inside space-y-1 text-sm text-gray-700">
        {steps.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ol>
    </div>
  )
}

export default HowToUseGuide
