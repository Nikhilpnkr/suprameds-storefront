import { Heading, Text } from "@medusajs/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const OFFERS = [
  {
    id: 1,
    title: "Flat 25% Off",
    description: "On all Vitality & Nutrition supplements",
    code: "HEALTH25",
    bg: "bg-[#2AB1AF]/10",
    border: "border-[#2AB1AF]/20",
    color: "text-[#2AB1AF]",
  },
  {
    id: 2,
    title: "Diabetes Care",
    description: "Up to 30% savings on testing kits",
    code: "DIACARE",
    bg: "bg-[#D9531E]/10",
    border: "border-[#D9531E]/20",
    color: "text-[#D9531E]",
  },
  {
    id: 3,
    title: "Free Delivery",
    description: "On first 3 orders above ₹500",
    code: "FIRST3",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    color: "text-blue-600",
  },
]

export default function OfferSlider() {
  return (
    <div className="w-full bg-white py-12">
      <div className="content-container">
        <div className="flex flex-col gap-y-6">
          <div className="flex items-end justify-between">
            <Heading level="h2" className="text-2xl font-bold text-foreground">
              Top Offers for You
            </Heading>
            <LocalizedClientLink href="/store" className="text-sm font-semibold text-[#2AB1AF] hover:underline">
              View All Offers
            </LocalizedClientLink>
          </div>
          
          <div className="flex gap-x-4 overflow-x-auto pb-6 scrollbar-hide snap-x items-stretch">
            {OFFERS.map((offer) => (
              <div 
                key={offer.id}
                className={`flex-none w-[320px] p-6 rounded-2xl border ${offer.border} ${offer.bg} snap-start flex flex-col justify-between hover:shadow-lg transition-shadow cursor-pointer`}
              >
                <div className="flex flex-col gap-y-2">
                  <span className={`text-xs font-bold uppercase tracking-widest ${offer.color}`}>
                    Limited Time Offer
                  </span>
                  <Heading level="h3" className="text-xl font-bold">
                    {offer.title}
                  </Heading>
                  <Text className="text-sm text-foreground/70 leading-relaxed">
                    {offer.description}
                  </Text>
                </div>
                
                <div className="mt-6 flex items-center justify-between bg-white/50 p-3 rounded-xl border border-dashed border-foreground/10">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-foreground/40">Use Code</span>
                    <span className="text-sm font-mono font-bold">{offer.code}</span>
                  </div>
                  <button className={`px-4 py-2 rounded-lg bg-white shadow-sm border ${offer.border} ${offer.color} text-xs font-bold hover:bg-white/80 active:scale-95 transition-all`}>
                    COPY
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
