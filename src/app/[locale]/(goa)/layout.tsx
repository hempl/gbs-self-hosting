import "../../globals.css"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { notFound } from "next/navigation"
import { hasLocale, NextIntlClientProvider } from "next-intl"
import { setRequestLocale } from "next-intl/server"
import { NuqsAdapter } from "nuqs/adapters/next/app"
import { Toaster } from "@/components/ui/sonner"
import { routing } from "@/i18n/routing"
import { ReactQueryProvider } from "../../_providers/react-query/react-query-provider"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Ganeshyoga Booking",
  description: "Free Yoga Booking Software ...",
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode
  params: Promise<{ locale: string }>
}>) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  // Enable static rendering
  setRequestLocale(locale)

  return (
    <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <NextIntlClientProvider>
        <NuqsAdapter>
          <ReactQueryProvider>
            {/* <Header /> */}
            <div className="flex h-screen overflow-hidden border-collapse">
              {/* <Sidebar></Sidebar> */}
              <main
                //         className="
                // min-h-screen flex-1
                // overflow-y-auto overflow-x-hidden
                // py-18 px-8
                // bg-background
                // flex flex-col
                // "
                className="
                  min-h-screen flex-1
                  overflow-y-auto overflow-x-hidden
                  py-2 px-8
                  bg-background
                  flex flex-col
                  "
              >
                {children}
              </main>
            </div>
            <Toaster expand={true} />
          </ReactQueryProvider>
        </NuqsAdapter>
      </NextIntlClientProvider>
    </body>
  )
}
