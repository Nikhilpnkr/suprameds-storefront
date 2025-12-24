
"use client"

import { useEffect, useState } from "react"
import { Text } from "@medusajs/ui"

type Batch = {
    id: string
    batch_number: string
    expiry_date: string
    quantity: number
}

type Variant = {
    id: string
    title: string
    sku: string
    product_batches: Batch[]
}

type BatchInfoProps = {
    productId: string
    variantId?: string
}

const BatchInfo = ({ productId, variantId }: BatchInfoProps) => {
    const [variants, setVariants] = useState<Variant[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchBatches = async () => {
            try {
                const baseUrl = process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || "http://localhost:9000"
                const res = await fetch(`${baseUrl}/store/products/${productId}/batches`)
                const data = await res.json()
                setVariants(data.variants || [])
            } catch (e) {
                console.error("Failed to fetch batches", e)
            } finally {
                setLoading(false)
            }
        }
        fetchBatches()
    }, [productId])

    if (loading) return <Text className="text-ui-fg-muted animate-pulse">Loading batch info...</Text>
    
    const currentVariant = variants.find(v => v.id === variantId) || variants[0]
    
    if (!currentVariant || !currentVariant.product_batches?.length) return null

    // Get the batch that is expiring soonest but still in stock
    const sortedBatches = currentVariant.product_batches
        .filter(b => b.quantity > 0)
        .sort((a, b) => new Date(a.expiry_date).getTime() - new Date(b.expiry_date).getTime())

    const currentBatch = sortedBatches[0]

    if (!currentBatch) return null

    const expiryDate = new Date(currentBatch.expiry_date)
    const isExpiringSoon = (expiryDate.getTime() - Date.now()) < (1000 * 60 * 60 * 24 * 90) // 90 days

    return (
        <div className="mt-2 p-2 bg-ui-bg-base border border-ui-border-base rounded flex items-center justify-between">
            <div className="flex flex-col">
                <span className="text-xsmall-regular uppercase text-ui-fg-muted font-medium">Best Before</span>
                <span className={`text-base-semi ${isExpiringSoon ? 'text-orange-600' : 'text-ui-fg-base'}`}>
                    {expiryDate.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                </span>
            </div>
            <div className="text-right">
                <span className="text-xsmall-regular uppercase text-ui-fg-muted block">Batch</span>
                <span className="text-small-regular text-ui-fg-subtle">{currentBatch.batch_number}</span>
            </div>
        </div>
    )
}

export default BatchInfo
