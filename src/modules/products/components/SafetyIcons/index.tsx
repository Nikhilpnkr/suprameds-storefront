import React from "react"
import { Text } from "@medusajs/ui"
import { AlertTriangle, Car, Baby, Wine, ShieldCheck } from "lucide-react"

interface SafetyIconsProps {
  product: any
}

const SafetyIcons: React.FC<SafetyIconsProps> = ({ product }) => {
  const safety = product.metadata?.safety_advice || [
    { type: "Alcohol", icon: Wine, status: "Unsafe", advice: "Avoid alcohol while taking this medicine." },
    { type: "Pregnancy", icon: Baby, status: "Consult Doctor", advice: "Consult your doctor before use." },
    { type: "Driving", icon: Car, status: "Caution", advice: "May cause drowsiness; drive with care." },
  ]

  return (
    <div className="my-8">
      <Text className="text-large-semi mb-4 text-foreground">Safety Advice</Text>
      <div className="grid grid-cols-1 gap-4">
        {safety.map((item: any) => (
          <div key={item.type} className="flex items-start gap-4 p-4 rounded-lg bg-muted/30 border border-border">
            <div className={`p-2 rounded-full ${
              item.status === 'Unsafe' ? 'bg-destructive/10 text-destructive' : 
              item.status === 'Safe' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
            }`}>
              <item.icon size={24} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <Text className="text-base-semi text-foreground">{item.type}</Text>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                  item.status === 'Unsafe' ? 'bg-destructive text-destructive-foreground' : 
                  item.status === 'Safe' ? 'bg-success text-success-foreground' : 'bg-warning text-warning-foreground'
                }`}>
                  {item.status}
                </span>
              </div>
              <Text className="text-small-regular text-muted-foreground mt-1">
                {item.advice}
              </Text>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SafetyIcons
