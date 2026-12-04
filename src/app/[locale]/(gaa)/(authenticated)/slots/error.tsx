"use client"

import { useTranslations } from "next-intl"
import { Placeholder } from "@/components/placeholder"

export default function Error({ error }: { error: Error }) {
  const t = useTranslations("Error")
  return <Placeholder label={error.message || t("something-went-wrong")} />
}
