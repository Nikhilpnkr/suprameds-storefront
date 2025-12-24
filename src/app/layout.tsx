import { getBaseURL } from "@lib/util/env"
import { Metadata } from "next"
import "styles/globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(getBaseURL()),
}

import { ThemeProvider } from "@modules/layout/components/theme-provider"
import { WishlistProvider } from "@modules/layout/components/WishlistProvider"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="relative">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <WishlistProvider>
            {children}
          </WishlistProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
