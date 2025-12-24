import { HttpTypes } from "@medusajs/types"
import { Heading, Text } from "@medusajs/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import WishlistButton from "@modules/common/components/WishlistButton"
import SubstitutesWidget from "../../components/substitutes-widget"
import DosageIcon from "../../components/DosageIcon"
import CredibilityBadge from "../../components/CredibilityBadge"
import ExpiryAssurance from "../../components/ExpiryAssurance"
import HowToUseGuide from "../../components/HowToUseGuide"
import PrescriptionModal from "../../components/PrescriptionModal"
import SeoHead from "../../../../components/SeoHead"
import Divider from "@modules/common/components/divider"

type ProductInfoProps = {
  product: HttpTypes.StoreProduct
}

const ProductInfo = ({ product }: ProductInfoProps) => {
  return (
    <>
      <SeoHead 
        title={`${product.title} | Suprameds`}
        description={product.description || `Buy ${product.title} online at Suprameds. Genuine medicines with fast delivery.`}
        image={product.thumbnail || ""}
        type="product"
      />
      <div id="product-info" className="flex flex-col gap-y-4">
        {product.collection && (
          <LocalizedClientLink
            href={`/collections/${product.collection.handle}`}
            className="text-medium text-muted-foreground hover:text-primary transition-colors uppercase tracking-wider font-bold text-[10px]"
          >
            {product.collection.title}
          </LocalizedClientLink>
        )}
        <div className="flex items-start justify-between gap-x-4">
          <Heading
            level="h2"
            className="text-4xl leading-tight text-foreground font-bold"
            data-testid="product-title"
          >
            {product.title}
          </Heading>
          <WishlistButton productId={product.id!} className="w-12 h-12 border border-border/50 shadow-sm flex-shrink-0" />
        </div>

        <div className="flex items-center gap-x-4">
           {(product as any).vendor && (
             <span className="text-primary font-bold text-small-regular underline cursor-pointer">
                Visit {(product as any).vendor} Store
             </span>
           )}
           <CredibilityBadge manufacturer={(product.metadata?.pharma_data as any)?.manufacturer || (product as any).vendor} />
        </div>

        <Divider />

        <div className="prose prose-sm max-w-none text-muted-foreground">
          <Text
            className="text-base-regular whitespace-pre-line"
            data-testid="product-description"
          >
            {product.description}
          </Text>
        </div>
      </div>
    </>
  )
}

export default ProductInfo
