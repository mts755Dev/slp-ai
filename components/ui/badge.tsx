import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-navy-900 text-white",
        secondary:
          "border-transparent bg-navy-100 text-navy-900",
        destructive:
          "border-transparent bg-red-500 text-white",
        outline: "border-navy-200 text-navy-700",
        gold: "border-transparent bg-gold-500 text-white",
        goldOutline: "border-gold-500 text-gold-700 bg-gold-50",
        success: "border-transparent bg-emerald-500 text-white",
        successOutline: "border-emerald-500 text-emerald-700 bg-emerald-50",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
