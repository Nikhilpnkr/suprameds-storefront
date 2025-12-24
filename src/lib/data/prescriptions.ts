"use server"

import { sdk } from "@lib/config"
import medusaError from "@lib/util/medusa-error"
import { getAuthHeaders, getCacheOptions } from "./cookies"

export type Prescription = {
  id: string
  image_url: string
  status: "PENDING" | "APPROVED" | "REJECTED"
  doctor_name?: string
  patient_name?: string
  created_at: string
}

export const listPrescriptions = async (
  limit: number = 10,
  offset: number = 0
) => {
  const headers = {
    ...(await getAuthHeaders()),
  }

  const next = {
    ...(await getCacheOptions("prescriptions")),
  }

  return sdk.client
    .fetch<{ prescriptions: Prescription[], count: number }>(`/store/prescriptions`, {
      method: "GET",
      query: {
        limit,
        offset,
      },
      headers,
      next,
      cache: "force-cache",
    })
    .then(({ prescriptions }) => prescriptions)
    .catch((err) => medusaError(err))
}
