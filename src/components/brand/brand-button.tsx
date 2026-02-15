import * as React from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function BrandButton({
  className,
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      className={cn(
        "h-12 rounded-xl text-base font-medium",
        "bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400",
        "hover:opacity-90 transition-all duration-200",
        "shadow-md",
        className
      )}
      {...props}
    />
  )
}
