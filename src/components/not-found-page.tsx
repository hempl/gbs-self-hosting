import { useTranslations } from "next-intl"
import PageLayout from "./page-layout"

export default function NotFoundPage() {
  const t = useTranslations("NotFoundPage")

  return (
    <PageLayout title={t("title")}>
      <p className="max-w-105">{t("description")}</p>
    </PageLayout>
  )
}
