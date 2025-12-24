import { Text } from "@medusajs/ui"
import Accordion from "../product-tabs/accordion"
import { HttpTypes } from "@medusajs/types"

const FAQ_ITEMS = [
  {
    question: "Is this medicine genuine?",
    answer: "Yes, all our medicines are sourced directly from authorized manufacturers and distributors. We guarantee 100% authenticity."
  },
  {
    question: "Do I need a prescription?",
    answer: "For Schedule H and H1 drugs, a valid prescription is mandatory. You can upload it during checkout or consult our partner doctors."
  },
  {
    question: "What is the expiry date?",
    answer: "We ensure a minimum shelf life of 6 months for all products. The exact expiry date will be printed on the package."
  },
  {
    question: "What is your return policy?",
    answer: "We accept returns for damaged or incorrect items within 7 days of delivery. Please keep the original packaging intact."
  },
]

type ProductFAQProps = {
  product: HttpTypes.StoreProduct
}

const ProductFAQ = ({ product }: ProductFAQProps) => {
  return (
    <div className="flex flex-col gap-y-4">
      <h3 className="text-xl font-bold">Frequently Asked Questions</h3>
      <Accordion type="single" collapsible className="w-full">
        {FAQ_ITEMS.map((item, index) => (
          <Accordion.Item 
            key={index} 
            value={`item-${index}`}
            title={item.question}
          >
            <Text className="text-sm text-ui-fg-subtle whitespace-pre-wrap">
              {item.answer}
            </Text>
          </Accordion.Item>
        ))}
      </Accordion>
    </div>
  )
}

export default ProductFAQ
