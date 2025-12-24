"use client"

import { Button } from "@medusajs/ui"
import { addToCart } from "@lib/data/cart"
import { HttpTypes } from "@medusajs/types"
import { useParams } from "next/navigation"
import { useState } from "react"

export default function QuickAddButton({ 
  product,
  variants 
}: { 
  product: HttpTypes.StoreProduct,
  variants: HttpTypes.StoreProductVariant[]
}) {
  const [isAdding, setIsAdding] = useState(false)
  const params = useParams()
  const countryCode = params.countryCode as string

  const handleQuickAdd = async (e: React.MouseEvent, quantity: number) => {
    e.preventDefault() // Prevent navigation to product page
    e.stopPropagation()

    if (!variants || variants.length === 0) return

    setIsAdding(true)

    // Default to the first variant (usually the smallest pack/strip)
    const defaultVariant = variants[0]

    try {
      await addToCart({
        variantId: defaultVariant.id,
        quantity: quantity,
        countryCode: countryCode,
      })
    } catch (err) {
      console.error("Failed to quick add", err)
    } finally {
      setIsAdding(false)
      setShowMenu(false)
    }
  }

  // Check strict inventory if managed
  const defaultVariant = variants?.[0]
  const inStock = defaultVariant && (
    !defaultVariant.manage_inventory || 
    defaultVariant.allow_backorder || 
    (defaultVariant.inventory_quantity || 0) > 0
  )

  if (!inStock) {
    return (
        <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-300 cursor-not-allowed">
            <span className="text-lg font-bold">+</span>
        </div>
    )
  }

  // Determine unit label based on variant options or title
  const getUnitLabel = (qty: number) => {
    // 1. Try to find a "Pack" or "Unit" option
    // This depends on how options are named in Medusa (e.g. "Pack Size", "Volume")
    const options = defaultVariant?.options || []
    
    // Common unit keywords to look for in option values
    const units = [
        { key: "strip", singular: "Strip", plural: "Strips" },
        { key: "box", singular: "Box", plural: "Boxes" },
        { key: "bottle", singular: "Bottle", plural: "Bottles" },
        { key: "tube", singular: "Tube", plural: "Tubes" },
        { key: "pack", singular: "Pack", plural: "Packs" },
        { key: "jar", singular: "Jar", plural: "Jars" },
        { key: "vial", singular: "Vial", plural: "Vials" },
    ]

    // Check variant title first (e.g. "1 Strip", "100ml Bottle")
    const title = defaultVariant?.title?.toLowerCase() || ""
    
    for (const unit of units) {
        if (title.includes(unit.key)) {
            return qty > 1 ? unit.plural : unit.singular
        }
    }

    // Fallback: Check options
    for (const opt of options) {
        const val = opt.value.toLowerCase()
        for (const unit of units) {
            if (val.includes(unit.key)) {
                return qty > 1 ? unit.plural : unit.singular
            }
        }
    }

    // Default fallback
    return qty > 1 ? "Units" : "Unit"
  }

  const [showMenu, setShowMenu] = useState(false)

  return (
    <div 
        className="relative" 
        onMouseEnter={() => setShowMenu(true)}
        onMouseLeave={() => setShowMenu(false)}
    >
        {showMenu && (
            <div className="absolute bottom-full right-0 mb-2 flex flex-col gap-1 bg-white shadow-xl border border-gray-100 rounded-lg p-1 z-50 animate-in fade-in zoom-in-95 duration-200 min-w-[100px]">
                <span className="text-[10px] text-gray-400 font-semibold px-2 py-1 text-center border-b border-gray-50 uppercase tracking-wider">
                    Add Qty
                </span>
                {[1, 5, 10].map((qty) => (
                    <button
                        key={qty}
                        onClick={(e) => handleQuickAdd(e, qty)}
                        className="w-full text-right px-3 py-1.5 hover:bg-teal-50 hover:text-[#2AB1AF] text-xs font-medium text-gray-600 rounded-md transition-colors whitespace-nowrap"
                    >
                        + {qty} {getUnitLabel(qty)}
                    </button>
                ))}
            </div>
        )}
        <button
            onClick={(e) => handleQuickAdd(e, 1)}
            disabled={isAdding}
            className="w-8 h-8 rounded-full border border-[#2AB1AF]/30 flex items-center justify-center text-[#2AB1AF] hover:bg-[#2AB1AF] hover:text-white transition-colors duration-200 disabled:opacity-50"
            data-testid="quick-add-button"
        >
            {isAdding ? (
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            ) : (
                <span className="text-lg font-bold">+</span>
            )}
        </button>
    </div>
  )
}
