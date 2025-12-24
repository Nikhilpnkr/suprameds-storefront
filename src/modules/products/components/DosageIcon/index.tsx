// src/modules/products/components/DosageIcon/index.tsx
import React, { FC } from "react"
import Image from "next/image"

interface Props {
  form: string
}

const iconMap: Record<string, string> = {
  tablet: "/icons/tablet.svg",
  syrup: "/icons/syrup.svg",
  injection: "/icons/injection.svg",
  cream: "/icons/cream.svg",
  capsule: "/icons/capsule.svg",
}

export const DosageIcon: FC<Props> = ({ form }) => {
  const src = iconMap[form.toLowerCase()] ?? "/icons/default.svg"
  return <Image src={src} alt={form} width={24} height={24} />
}

export default DosageIcon
