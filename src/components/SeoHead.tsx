"use client"

import Head from "next/head"
import { usePathname } from "next/navigation"

interface SeoHeadProps {
  title: string
  description?: string
  image?: string
  url?: string
  type?: "website" | "product" | "article"
  // optional canonical URL and hreflang map
  canonicalUrl?: string
  hreflang?: Record<string, string> // e.g. { en: "https://example.com/en", fr: "https://example.com/fr" }
  // optional structured data for a product
  structuredData?: object
}

export const SeoHead: React.FC<SeoHeadProps> = ({
  title,
  description,
  image,
  url,
  type = "website",
  canonicalUrl,
  hreflang,
  structuredData,
}) => {
  const pathname = usePathname()
  const pageUrl = url ?? `${process.env.NEXT_PUBLIC_SITE_URL}${pathname}`

  return (
    <Head>
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
      <meta property="og:title" content={title} />
      {description && <meta property="og:description" content={description} />}
      {image && <meta property="og:image" content={image} />}
      <meta property="og:url" content={pageUrl} />
      <meta property="og:type" content={type} />
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      {description && <meta name="twitter:description" content={description} />}
      {image && <meta name="twitter:image" content={image} />}
      {/* Canonical */}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
      {/* Hreflang links */}
      {hreflang &&
        Object.entries(hreflang).map(([lang, href]) => (
          <link key={lang} rel="alternate" hrefLang={lang} href={href} />
        ))}
      {/* Structured Data */}
      {structuredData && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      )}
    </Head>
  )
}

export default SeoHead
