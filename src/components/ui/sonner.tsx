"use client"

import { useTheme } from "@teispace/next-themes"
import { LucideBadgeInfo, LucideCircleAlert, LucideCircleCheckBig, LucideCloudAlert, LucideLoader2 } from "lucide-react"
import { Toaster as Sonner } from "sonner"

type ToasterProps = React.ComponentProps<typeof Sonner>

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      icons={{
        success: <LucideCircleCheckBig color="white" />,
        info: <LucideBadgeInfo color="white" />,
        warning: <LucideCloudAlert color="#ff2600" />,
        error: <LucideCircleAlert color="#ff2600" />,
        loading: <LucideLoader2 color="white" />,
      }}
      theme={theme as ToasterProps["theme"]}
      className="toaster group text-lg"
      toastOptions={{
        style: { color: "white", background: "#0A7275", fontSize: "14px" },
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
