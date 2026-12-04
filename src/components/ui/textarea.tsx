import * as React from "react"
import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-md border border-input bg-input px-2.5 py-2 transition-colors outline-none focus-visible:border-ring focus-visible:ring-ring/50 placeholder:text-muted-foreground  disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 text-base md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        className,
      )}
      {...props}
    />
  )
}

// HEM 26-10-20 rounded-lg => rounded-md
// HEM: bg-transparent => bg-input
// HEM: took focus out of className
// focus-visible:ring-3
// Hem: inserted the following in className
// nothing
export { Textarea }
