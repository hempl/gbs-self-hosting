import { MetadataRoute } from "next"
import { getTranslations } from "next-intl/server"
import { routing } from "@/i18n/routing"

const manifest = async (): Promise<MetadataRoute.Manifest> => {
  const t = await getTranslations({
    locale: routing.defaultLocale,
    namespace: "Manifest",
  })

  return {
    name: t("Ganeshyoga Booking System (GBS)"),
    start_url: "https://your-provided-domain.com",
    theme_color: "#72fa78",
  }
}

export default manifest
