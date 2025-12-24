import { ShieldCheck, Truck, CreditCard, Headphones } from "lucide-react"
import { Text } from "@medusajs/ui"

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "100% Genuine Medicines",
    description: "Sourced directly from manufacturers"
  },
  {
    icon: Truck,
    title: "Express Delivery",
    description: "Delivery within 24-48 hours"
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description: "100% safe & secure transactions"
  },
  {
    icon: Headphones,
    title: "Expert Support",
    description: "Pharmacist assistance available"
  },
]

const TrustBar = () => {
  return (
    <div className="bg-ui-bg-subtle py-12 border-y border-ui-border-base">
      <div className="content-container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center gap-3 p-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2">
                <feature.icon size={24} strokeWidth={1.5} />
              </div>
              <div className="flex flex-col gap-1">
                <Text className="text-base font-bold text-ui-fg-base">
                  {feature.title}
                </Text>
                <Text className="text-small-regular text-ui-fg-subtle">
                  {feature.description}
                </Text>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TrustBar
