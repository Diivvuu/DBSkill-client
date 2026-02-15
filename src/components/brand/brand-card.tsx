import * as React from "react"

import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export function BrandCard({
  className,
  ...props
}: React.ComponentProps<typeof Card>) {
  return (
    <Card
      className={cn(
        "rounded-3xl backdrop-blur-xl",
        "border border-white/40",
        "bg-white/70 shadow-xl",
        className
      )}
      {...props}
    />
  )
}
