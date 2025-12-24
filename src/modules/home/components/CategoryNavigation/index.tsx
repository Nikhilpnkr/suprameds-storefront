import React from "react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Text } from "@medusajs/ui"
import { Pill, Activity, FlaskConical, HeartPulse, Sparkles, ShoppingBag } from "lucide-react"

const categories = [
  { name: "Medicines", icon: Pill, color: "bg-primary/10 text-primary", href: "/store" },
  { name: "Lab Tests", icon: FlaskConical, color: "bg-info/10 text-info", href: "/store" },
  { name: "Healthcare", icon: HeartPulse, color: "bg-success/10 text-success", href: "/store" },
  { name: "Wellness", icon: Sparkles, color: "bg-warning/10 text-warning", href: "/store" },
  { name: "Personal Care", icon: Activity, color: "bg-destructive/10 text-destructive", href: "/store" },
  { name: "Devices", icon: ShoppingBag, color: "bg-secondary/10 text-secondary", href: "/store" },
]

const CategoryNavigation = () => {
  return (
    <div className="py-12 bg-background dark:bg-background/20 transition-colors">
      <div className="content-container">
        <div className="grid grid-cols-2 xsmall:grid-cols-3 small:grid-cols-6 gap-6 small:gap-8">
          {categories.map((cat) => (
            <LocalizedClientLink 
               key={cat.name} 
               href={cat.href}
               className="flex flex-col items-center gap-y-3 group"
            >
              <div className={`w-16 h-16 small:w-20 small:h-20 rounded-full flex items-center justify-center ${cat.color} group-hover:scale-110 transition-transform duration-300 shadow-sm border border-border/50 dark:border-white/5`}>
                <cat.icon size={28} className="small:hidden" />
                <cat.icon size={32} className="hidden small:block" />
              </div>
              <Text className="text-[10px] small:text-small-semi text-foreground group-hover:text-primary transition-colors text-center uppercase tracking-wider font-bold">
                {cat.name}
              </Text>
            </LocalizedClientLink>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CategoryNavigation
