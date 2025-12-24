"use client"

import { toast } from "@medusajs/ui"
import { useEffect, useRef } from "react"

export default function OrderNotificationToast() {
  const hasToasted = useRef(false)

  useEffect(() => {
    if (!hasToasted.current) {
        setTimeout(() => {
            toast.success("Confirmation Email Sent", {
                description: "We have sent an order confirmation to your email.",
                duration: 5000,
            })
        }, 1500)
        hasToasted.current = true
    }
  }, [])

  return null
}
