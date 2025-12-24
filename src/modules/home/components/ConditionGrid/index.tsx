import React from "react"
import { Text, Heading } from "@medusajs/ui"
import { Heart, Droplets, Brain, Activity, Zap, ShieldAlert } from "lucide-react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const conditions = [
  { name: "Diabetes", icon: Droplets, color: "bg-red-50 text-red-600", handle: "diabetes" },
  { name: "Heart Care", icon: Heart, color: "bg-rose-50 text-rose-600", handle: "heart-care" },
  { name: "Brain Health", icon: Brain, color: "bg-purple-50 text-purple-600", handle: "brain-health" },
  { name: "Liver Care", icon: Activity, color: "bg-amber-50 text-amber-600", handle: "liver-care" },
  { name: "Kidney Care", icon: Zap, color: "bg-blue-50 text-blue-600", handle: "kidney-care" },
  { name: "Immunity", icon: ShieldAlert, color: "bg-green-50 text-green-600", handle: "immunity" },
]

const ConditionGrid = () => {
  return (
    <div className="py-16 bg-background dark:bg-background/50 border-y border-border/50 transition-colors">
      <div className="content-container">
        <div className="flex flex-col gap-y-2 mb-10 text-center items-center">
           <Heading level="h2" className="text-3xl font-black text-foreground">Manage Chronic Conditions</Heading>
           <Text className="text-muted-foreground dark:text-foreground/60 text-lg">Specialized care for life's most common health challenges</Text>
           <div className="w-20 h-1.5 bg-primary rounded-full mt-2" />
        </div>

        <div className="grid grid-cols-2 small:grid-cols-3 large:grid-cols-6 gap-6">
          {conditions.map((item) => (
            <LocalizedClientLink 
              key={item.name} 
              href={`/collections/${item.handle}`}
              className="group flex flex-col items-center gap-y-4 p-8 rounded-3xl bg-card border border-border/60 dark:border-white/5 hover:border-primary hover:shadow-xl hover:-translate-y-2 transition-all duration-300 shadow-sm"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
                <item.icon size={32} strokeWidth={2.5} />
              </div>
              <Text className="text-base-semi text-foreground group-hover:text-primary transition-colors">{item.name}</Text>
            </LocalizedClientLink>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ConditionGrid
