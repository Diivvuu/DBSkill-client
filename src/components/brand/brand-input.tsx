import * as React from "react"

import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

export function BrandInput({
  className,
  ...props
}: React.ComponentProps<typeof Input>) {
  return (
    <Input
      className={cn(
        "h-12 rounded-xl",
        "border border-slate-200",
        "bg-white/80 backdrop-blur-md",
        "focus:ring-2 focus:ring-sky-300 focus:border-sky-300",
        "text-slate-700 placeholder:text-slate-400",
        className
      )}
      {...props}
    />
  )
}
