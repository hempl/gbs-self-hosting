"use client"

import { usePathname } from "next/navigation"
import { useTranslations } from "next-intl"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Link } from "@/i18n/navigation"
import { slotsGenerateDailyPath, slotsGenerateSinglePath, slotsGenerateWeeklyPath } from "@/paths"

type GenerateSlotsTabsProps = {
  courseId: string
}
const GenerateSlotsTabs = ({ courseId }: GenerateSlotsTabsProps) => {
  const t = useTranslations("GenerateSlotsTabs")
  const pathName = usePathname()

  return (
    <Tabs value={pathName.split("/").at(-1)}>
      <TabsList className="grid grid-cols-3 rounded-x4 p-1 bg-secondary dark:bg-neutral-800">
        <TabsTrigger
          className="rounded-x4 sm:text-sm data-[state=active]:bg-white data-[state=active]:text-neutral-900 text-white dark:data-[state=active]:bg-neutral-700 dark:data-[state=active]:text-neutral-100"
          value="daily"
          asChild
        >
          <Link href={slotsGenerateDailyPath(courseId)}>{t("daily")}</Link>
        </TabsTrigger>
        <TabsTrigger
          className="rounded-x4 sm:text-sm data-[state=active]:bg-white data-[state=active]:text-neutral-900 text-white dark:data-[state=active]:bg-neutral-700 dark:data-[state=active]:text-neutral-100"
          value="weekly"
          asChild
        >
          <Link href={slotsGenerateWeeklyPath(courseId)}>{t("weekly")}</Link>
        </TabsTrigger>
        <TabsTrigger
          className="rounded-x4 sm:text-sm data-[state=active]:bg-white data-[state=active]:text-neutral-900 text-white dark:data-[state=active]:bg-neutral-700 dark:data-[state=active]:text-neutral-100"
          value="single"
          asChild
        >
          <Link href={slotsGenerateSinglePath(courseId)}>{t("single")}</Link>
        </TabsTrigger>
      </TabsList>
    </Tabs>
  )
}

export { GenerateSlotsTabs }
