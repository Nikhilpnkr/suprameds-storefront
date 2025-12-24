"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useCallback, useEffect, useState } from "react"
import { Heading, Text, clx } from "@medusajs/ui"
import SortProducts, { SortOptions } from "../refinement-list/sort-products"

type FilterSidebarProps = {
  sortBy: SortOptions
  vendors?: string[]
}

const FilterSidebar = ({ sortBy, vendors = [] }: FilterSidebarProps) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [priceRange, setPriceRange] = useState<{ min: string; max: string }>({
    min: searchParams.get("price_min") || "",
    max: searchParams.get("price_max") || "",
  })

  // Derive active vendors from URL
  const activeVendors = searchParams.getAll("vendors")

  const createQueryString = useCallback(
    (updates: Record<string, string | string[] | null>) => {
      const params = new URLSearchParams(searchParams)
      
      Object.entries(updates).forEach(([key, value]) => {
        if (value === null) {
          params.delete(key)
        } else if (Array.isArray(value)) {
          params.delete(key)
          value.forEach(v => params.append(key, v))
        } else {
          params.set(key, value)
        }
      })

      return params.toString()
    },
    [searchParams]
  )

  const applyPriceFilter = () => {
    const query = createQueryString({
      price_min: priceRange.min || null,
      price_max: priceRange.max || null,
    })
    router.push(`${pathname}?${query}`)
  }

  const toggleVendor = (vendor: string) => {
    const newVendors = activeVendors.includes(vendor)
      ? activeVendors.filter(v => v !== vendor)
      : [...activeVendors, vendor]
    
    const query = createQueryString({
      vendors: newVendors.length > 0 ? newVendors : null
    })
    router.push(`${pathname}?${query}`)
  }

  const setQueryParams = (name: string, value: string) => {
    const query = createQueryString({ [name]: value })
    router.push(`${pathname}?${query}`)
  }

  return (
    <div className="flex flex-col gap-y-8 w-full small:w-[250px] flex-shrink-0">
      <div className="flex flex-col gap-y-4">
        <Text className="text-ui-fg-muted text-xs font-bold uppercase tracking-wider">Sort By</Text>
        <SortProducts sortBy={sortBy} setQueryParams={setQueryParams} />
      </div>

      <div className="flex flex-col gap-y-4">
        <Text className="text-ui-fg-muted text-xs font-bold uppercase tracking-wider">Price Range</Text>
        <div className="flex items-center gap-x-2">
          <input
            type="number"
            placeholder="Min"
            className="w-full bg-ui-bg-field border border-ui-border-base rounded-md px-3 py-2 text-small-regular focus:border-primary outline-none"
            value={priceRange.min}
            onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && applyPriceFilter()}
          />
          <span className="text-ui-fg-muted">-</span>
          <input
            type="number"
            placeholder="Max"
            className="w-full bg-ui-bg-field border border-ui-border-base rounded-md px-3 py-2 text-small-regular focus:border-primary outline-none"
            value={priceRange.max}
            onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && applyPriceFilter()}
          />
        </div>
        <button 
          onClick={applyPriceFilter}
          className="w-full bg-ui-button-neutral hover:bg-ui-button-neutral-hover border border-ui-border-base rounded-md py-1.5 text-xs font-medium transition-colors"
        >
          Apply Price
        </button>
      </div>

      {vendors.length > 0 && (
        <div className="flex flex-col gap-y-4">
          <Text className="text-ui-fg-muted text-xs font-bold uppercase tracking-wider">Brands</Text>
          <div className="flex flex-col gap-y-2">
            {vendors.map((vendor) => (
              <label key={vendor} className="flex items-center gap-x-3 cursor-pointer group">
                <div className={clx(
                  "w-4 h-4 rounded border flex items-center justify-center transition-all",
                  activeVendors.includes(vendor) 
                    ? "bg-primary border-primary" 
                    : "border-ui-border-strong group-hover:border-primary"
                )}>
                  {activeVendors.includes(vendor) && (
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1.5 4L3.5 6L8.5 1.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </div>
                <span className={clx(
                  "text-small-regular transition-colors",
                  activeVendors.includes(vendor) ? "text-primary font-semibold" : "text-ui-fg-subtle group-hover:text-ui-fg-base"
                )}>
                  {vendor}
                </span>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default FilterSidebar
