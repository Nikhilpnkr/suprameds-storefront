"use client"

import React, { useEffect } from "react"
import { useParams } from "next/navigation"

export default function RecentlyViewedTracker({ productId }: { productId: string }) {
  useEffect(() => {
    if (!productId) return

    try {
      const saved = localStorage.getItem("suprameds_recent")
      let recent: string[] = saved ? JSON.parse(saved) : []
      
      // Remove current if exists (to move to top)
      recent = recent.filter(id => id !== productId)
      
      // Add to front
      recent.unshift(productId)
      
      // Limit to 10
      recent = recent.slice(0, 10)
      
      localStorage.setItem("suprameds_recent", JSON.stringify(recent))
    } catch (e) {
      console.error("Failed to update recently viewed", e)
    }
  }, [productId])

  return null
}
