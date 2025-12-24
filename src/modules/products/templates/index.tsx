import React, { Suspense } from "react"

import ImageGallery from "@modules/products/components/image-gallery"
import ProductActions from "@modules/products/components/product-actions"
import ProductOnboardingCta from "@modules/products/components/product-onboarding-cta"
import ProductTabs from "@modules/products/components/product-tabs"
import RelatedProducts from "@modules/products/components/related-products"
import ProductInfo from "@modules/products/templates/product-info"
import SkeletonRelatedProducts from "@modules/skeletons/templates/skeleton-related-products"
import { notFound } from "next/navigation"
import { HttpTypes } from "@medusajs/types"

import ProductActionsWrapper from "./product-actions-wrapper"
import ProductFactBox from "../components/ProductFactBox"
import SafetyIcons from "../components/SafetyIcons"
import RecentlyViewedTracker from "../components/recently-viewed/tracker"
import RecentlyViewedProducts from "../components/recently-viewed"
import StructuredData from "../components/product-structured-data"
import { ShieldCheck } from "lucide-react"
import { Text } from "@medusajs/ui"

type ProductTemplateProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  countryCode: string
  images: HttpTypes.StoreProductImage[]
}

const ProductTemplate: React.FC<ProductTemplateProps> = ({
  product,
  region,
  countryCode,
  images,
}) => {
  if (!product || !product.id) {
    return notFound()
  }

  return (
    <>
      <div
        className="content-container grid grid-cols-1 small:grid-cols-[200px_1fr_320px] gap-8 py-8 relative"
        data-testid="product-container"
      >
        {/* Left Column: Quick Navigation & Trust Badges */}
        <aside className="hidden small:flex flex-col sticky top-48 h-fit gap-y-6">
          <div className="flex flex-col gap-y-4 border-l border-border pl-4 font-sans text-small-regular text-muted-foreground">
            <a href="#overview" className="hover:text-primary transition-colors text-primary font-bold">Overview</a>
            <a href="#uses" className="hover:text-primary transition-colors">Uses</a>
            <a href="#side-effects" className="hover:text-primary transition-colors">Side Effects</a>
            <a href="#interactions" className="hover:text-primary transition-colors">Interactions</a>
          </div>
          <div className="p-4 bg-accent/30 rounded-lg border border-accent/20">
            <ShieldCheck className="text-primary mb-2" size={20} />
            <Text className="text-xsmall-regular text-primary font-bold uppercase">Pharmacist Verified</Text>
            <Text className="text-[10px] text-muted-foreground leading-tight mt-1">
              Verified by registered pharmacists for quality.
            </Text>
          </div>
        </aside>

        {/* Center Column: Core Clinical Content */}
        <main className="flex flex-col gap-y-6 min-w-0">
          <div id="overview" className="grid grid-cols-1 medium:grid-cols-[250px_1fr] gap-8 items-start">
            <div className="block w-full">
              <ImageGallery images={images} />
            </div>
            <ProductInfo product={product} />
          </div>

          {/* Product Fact Box */}
          <Suspense fallback={<div className="h-40 bg-muted animate-pulse rounded-lg" />}>
             <ProductFactBox product={product} />
          </Suspense>

          {/* Safety & Icons */}
          <SafetyIcons product={product} />

          <div id="uses" className="prose prose-sm max-w-none">
            <ProductTabs product={product} />
          </div>
        </main>

        {/* Right Column: Sticky Pricing & CTA */}
        <aside className="flex flex-col sticky top-48 h-fit gap-y-6">
          <div className="p-6 bg-card border border-border rounded-xl shadow-md">
            <ProductOnboardingCta />
            <Suspense
              fallback={
                <ProductActions
                  disabled={true}
                  product={product}
                  region={region}
                />
              }
            >
              <ProductActionsWrapper id={product.id} region={region} />
            </Suspense>
          </div>
          
          <div className="p-4 bg-success/5 border border-success/10 rounded-lg">
             <Text className="text-xsmall-regular text-success font-bold uppercase">Express Delivery</Text>
             <Text className="text-small-regular text-foreground mt-1 font-bold">Get it in 24 - 48 Hours</Text>
          </div>
        </aside>
      </div>
      <div
        className="content-container my-16 small:my-32"
        data-testid="related-products-container"
      >
        <Suspense fallback={<SkeletonRelatedProducts />}>
          <RelatedProducts product={product} countryCode={countryCode} />
        </Suspense>
        <RecentlyViewedProducts />
      </div>
      <RecentlyViewedTracker productId={product.id} />
      <StructuredData product={product} region={region} />
    </>
  )
}

export default ProductTemplate
