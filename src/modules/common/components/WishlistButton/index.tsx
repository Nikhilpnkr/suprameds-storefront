"use client"

import { Heart } from "lucide-react"
import { useWishlist } from "@modules/layout/components/WishlistProvider"
import { clx } from "@medusajs/ui"

export default function WishlistButton({ productId, className }: { productId: string, className?: string }) {
  const { toggleWishlist, isInWishlist } = useWishlist()
  const active = isInWishlist(productId)

  return (
    <button
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggleWishlist(productId)
      }}
      className={clx(
        "flex items-center justify-center rounded-full transition-all duration-200",
        active ? "bg-red-50 text-red-500 scale-110" : "bg-white/80 hover:bg-white text-muted-foreground",
        className
      )}
    >
      <Heart 
        size={18} 
        fill={active ? "currentColor" : "none"} 
        strokeWidth={active ? 2.5 : 2}
      />
    </button>
  )
}
