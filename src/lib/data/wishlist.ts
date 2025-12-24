"use server"

import { sdk } from "@lib/config"
import { getAuthHeaders } from "./cookies"

export const retrieveWishlist = async () => {
  const headers = {
    ...(await getAuthHeaders()),
  }

  return sdk.client.fetch(`/store/wishlist`, {
    method: "GET",
    headers,
  })
}

export const addToWishlist = async (variantId: string) => {
  const headers = {
    ...(await getAuthHeaders()),
  }

  // Updated to point to /store/wishlist based on route.ts
  return sdk.client.fetch(`/store/wishlist`, {
    method: "POST",
    headers,
    body: {
      variant_id: variantId,
    },
  })
}

export const removeFromWishlist = async (itemId: string) => {
  const headers = {
    ...(await getAuthHeaders()),
  }

  return sdk.client.fetch(`/store/wishlist/item/${itemId}`, {
    method: "DELETE",
    headers,
  })
}
