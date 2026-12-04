"use client"

import "./globals.css"
import { Geist } from "next/font/google"
import { ReactNode } from "react"
import { ThemeProvider } from "@/components/theme/theme-provider"
import { cn } from "@/lib/utils"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })

type Props = {
  children: ReactNode
}

// Since we have a `not-found.tsx` page on the root, a layout file
// is required, even if it's just passing children through.
const RootLayout = ({ children }: Props) => {
  return (
    <html suppressHydrationWarning lang="en" className={cn("font-sans", geist.variable)}>
      <ThemeProvider>{children}</ThemeProvider>
    </html>
  )
}

export default RootLayout
