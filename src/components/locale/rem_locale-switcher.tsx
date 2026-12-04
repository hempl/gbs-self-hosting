"use client"
import { useLocale } from "next-intl"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { usePathname, useRouter } from "@/i18n/navigation"

export const LocaleSwitcher = () => {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()

  const switchLocale = (newLocale: string) => {
    if (newLocale !== locale) {
      router.replace(pathname, { locale: newLocale })

      router.refresh()
    }
  }
  return (
    <div className="w-full min-w-xs space-y-2">
      <Select onValueChange={switchLocale}>
        <SelectTrigger id={locale} className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Locales</SelectLabel>
            <SelectItem value="de">DE</SelectItem>
            <SelectItem value="en">EN</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}
