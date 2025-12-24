import { Metadata } from "next"

import FeaturedProducts from "@modules/home/components/featured-products"
import Hero from "@modules/home/components/hero"
import Benefits from "@modules/home/components/benefits"
import CategoryNavigation from "@modules/home/components/CategoryNavigation"
import { listCollections } from "@lib/data/collections"
import { getRegion } from "@lib/data/regions"

export const metadata: Metadata = {
  title: "Suprameds - Your Health, Delivered",
  description:
    "Premium healthcare products delivered to your doorstep. Fast, reliable, and trusted.",
}

import ConditionGrid from "@modules/home/components/ConditionGrid"
import OfferSlider from "@modules/home/components/OfferSlider"
import TrustBar from "@modules/home/components/trust-bar"

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params

  const { countryCode } = params

  const region = await getRegion(countryCode)

  const { collections } = await listCollections({
    fields: "id, handle, title",
  })

  if (!collections || !region) {
    return null
  }

  return (
    <>
      <Hero />
      <OfferSlider />
      <CategoryNavigation />
      <TrustBar />
      <ConditionGrid />
      <div className="py-16 bg-muted/20">
        <div className="content-container flex flex-col gap-y-16">
           <FeaturedProducts collections={collections} region={region} />
        </div>
      </div>
      <Benefits />
    </>
  )
}
