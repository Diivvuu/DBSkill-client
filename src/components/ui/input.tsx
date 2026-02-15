import * as React from "react"
import { cn } from "@/lib/utils"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-12 w-full rounded-2xl border px-4 py-2 text-sm outline-none transition",
          "bg-white/70 backdrop-blur-md",
          "border-[color:var(--crayon-border)]",
          "text-[color:var(--crayon-ink)] placeholder:text-slate-500/70",
          "focus-visible:ring-4 focus-visible:ring-[color:var(--crayon-ring)] focus-visible:border-[color:var(--crayon-primary)]",
          "disabled:cursor-not-allowed disabled:opacity-60",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }