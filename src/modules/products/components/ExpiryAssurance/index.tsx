// src/modules/products/components/ExpiryAssurance/index.tsx
import React from "react"

interface Props {
  shelfLifeMonths?: number
}

export const ExpiryAssurance: React.FC<Props> = ({ shelfLifeMonths }) => {
  const months = shelfLifeMonths ? Math.floor(shelfLifeMonths / 2) : 6
  return (
    <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-100 rounded-lg text-green-800">
      <span className="text-xl">📅</span>
      <div className="flex flex-col">
        <span className="font-semibold text-sm">Expiry Assurance</span>
        <span className="text-xs">We guarantee at least {months} months shelf life on delivery.</span>
      </div>
    </div>
  )
}

export default ExpiryAssurance
