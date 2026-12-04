"use client"

import { useTranslations } from "next-intl"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Link, usePathname } from "@/i18n/navigation"
import { accountPasswordPath, accountProfilePath } from "@/paths"

const AccountTabs = () => {
  const t = useTranslations("AccountTabs")
  const pathName = usePathname()

  return (
    <Tabs value={pathName.split("/").at(-1)}>
      <TabsList className="grid grid-cols-2 rounded-x4 p-1 bg-secondary dark:bg-neutral-800">
        <TabsTrigger
          className="rounded-x4 sm:text-sm data-[state=active]:bg-white data-[state=active]:text-neutral-900 text-white dark:data-[state=active]:bg-neutral-700 dark:data-[state=active]:text-neutral-100"
          value="profile"
          asChild
        >
          <Link href={accountProfilePath()}>{t("Profile")}</Link>
        </TabsTrigger>
        <TabsTrigger
          className="rounded-x4 sm:text-sm data-[state=active]:bg-white data-[state=active]:text-neutral-900 text-white dark:data-[state=active]:bg-neutral-700 dark:data-[state=active]:text-neutral-100"
          value="password"
          asChild
        >
          <Link href={accountPasswordPath()}>{t("Password")}</Link>
        </TabsTrigger>
      </TabsList>
    </Tabs>
  )
}

export { AccountTabs }
