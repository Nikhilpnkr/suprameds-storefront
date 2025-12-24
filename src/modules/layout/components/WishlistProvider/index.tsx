"use client"

import React, { createContext, useContext, useEffect, useState } from "react"
import { addToWishlist, removeFromWishlist, retrieveWishlist } from "@lib/data/wishlist"

type WishlistContextType = {
  wishlist: string[]
  toggleWishlist: (id: string) => void
  isInWishlist: (id: string) => boolean
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined)

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [wishlist, setWishlist] = useState<string[]>([])
  const [items, setItems] = useState<any[]>([])

  useEffect(() => {
    const initWishlist = async () => {
      try {
        const res = await retrieveWishlist() as any
        const wishlist = res.wishlist
        if (wishlist?.items) {
          setWishlist(wishlist.items.map((i: any) => i.variant_id))
          setItems(wishlist.items)
        }
      } catch (e) {
        // Silent fail if not logged in
      }
    }
    initWishlist()
  }, [])

  const toggleWishlist = async (variantId: string) => {
    const isIn = wishlist.includes(variantId)
    
    // Optimistic Update
    setWishlist((prev) => {
       return isIn ? prev.filter(id => id !== variantId) : [...prev, variantId]
    })

    try {
      if (isIn) {
        // Find item ID
        const item = items.find(i => i.variant_id === variantId)
        if (item) {
          await removeFromWishlist(item.id)
          setItems(prev => prev.filter(i => i.id !== item.id))
        }
      } else {
        const res = await addToWishlist(variantId) as any
        const item = res.item
        setItems(prev => [...prev, item])
      }
    } catch (e) {
      console.error("Failed to toggle wishlist item", e)
      // Revert optimization would go here
    }
  }

  const isInWishlist = (id: string) => wishlist.includes(id)

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  )
}

export const useWishlist = () => {
  const context = useContext(WishlistContext)
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider")
  }
  return context
}
