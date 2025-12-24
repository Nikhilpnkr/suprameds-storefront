import { listCartShippingMethods } from "@lib/data/fulfillment"
import { listCartPaymentMethods } from "@lib/data/payment"
import { HttpTypes } from "@medusajs/types"
import Addresses from "@modules/checkout/components/addresses"
import Payment from "@modules/checkout/components/payment"
import Review from "@modules/checkout/components/review"
import Shipping from "@modules/checkout/components/shipping"

import { listProducts } from "@lib/data/products"
import { Prescription } from "@lib/data/prescriptions"

export default async function CheckoutForm({
  cart,
  customer,
  prescriptions,
}: {
  cart: HttpTypes.StoreCart | null
  customer: HttpTypes.StoreCustomer | null
  prescriptions?: Prescription[]
}) {
  if (!cart) {
    return null
  }

  const shippingMethods = await listCartShippingMethods(cart.id)
  const paymentMethods = await listCartPaymentMethods(cart.region?.id ?? "")

  if (!shippingMethods || !paymentMethods) {
    return null
  }

  // Prescription Validation Logic
  let isRxBlocked = false
  
  if (cart.items?.length) {
     const productIds = cart.items.map(item => item.variant?.product?.id).filter(Boolean) as string[]
     if (productIds.length > 0) {
        let products: HttpTypes.StoreProduct[] = []
        try {
            const res = await listProducts({
                 queryParams: {
                   id: productIds,
                   // Append to default fields logic might be tricky if we overwrite 'fields'. 
                   // Let's try to just fetch defaults + pharma
                   // actually listProducts overwrites fields. 
                   // Let's being safer and just asking for standard fields too if needed, or check if this call works.
                   fields: "id,title,thumbnail,+pharma_product.is_prescription_required",
                   limit: 100 
                 },
                 regionId: cart.region?.id
            })
            products = res.response.products
        } catch (e) {
            console.error("❌ Error fetching products for prescription check:", e)
        }

        const rxRequiredProducts = products.filter((p: any) => p.pharma_product?.is_prescription_required)
        
        if (rxRequiredProducts.length > 0) {
            const hasApprovedPrescription = prescriptions?.some(p => p.status === "APPROVED")
            if (!hasApprovedPrescription) {
                isRxBlocked = true
            }
        }
     }
  }


  return (
    <div className="w-full grid grid-cols-1 gap-y-8">
      <Addresses cart={cart} customer={customer} />

      <Shipping cart={cart} availableShippingMethods={shippingMethods} />

      <Payment cart={cart} availablePaymentMethods={paymentMethods} isRxBlocked={isRxBlocked} />

      <Review cart={cart} />
    </div>
  )
}
