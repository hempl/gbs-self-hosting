"use client"

import { LucideLogIn, LucideUserRoundPlus } from "lucide-react"
import Image from "next/image"
import { useTranslations } from "next-intl"
import { LocaleSwitcher } from "@/components/locale/locale-switcher"
import { ThemeSwitcher } from "@/components/theme/theme-switcher"
import { buttonVariants } from "@/components/ui/button"
import { useAuth } from "@/features/auth/hooks/use-auth"
import { Link } from "@/i18n/navigation"
import { cn } from "@/lib/utils"
// import { YogaTabler } from "@/myicons/yoga-tabler"
import { homePath, signInPath, signUpPath, slotsPath } from "@/paths"
import { AccountDropdown } from "./account-dropdown"
import { MainMenuDropdown } from "./main-menu-dropdown"

const Header = () => {
  const t = useTranslations("Header")
  const { user, isFetched, membershipRoles } = useAuth()
  if (!isFetched) {
    return null
  }

  const accountItems = user ? (
    <AccountDropdown user={user} />
  ) : (
    <div>
      <div className="hidden md:flex items-center gap-x-2">
        <Link href={signUpPath()} className={cn(buttonVariants({ variant: "outline" }))}>
          {t("register")}
        </Link>
        <Link href={signInPath()} className={cn(buttonVariants({ variant: "default" }))}>
          {t("log-in")}
        </Link>
      </div>
      <div className="md:hidden flex items-center gap-x-2">
        <Link href={signUpPath()} className={cn(buttonVariants({ variant: "outline" }))}>
          <LucideUserRoundPlus />
        </Link>
        <Link href={signInPath()} className={cn(buttonVariants({ variant: "default" }))}>
          <LucideLogIn />
        </Link>
      </div>
    </div>
  )

  const mainmenu = user && membershipRoles ? <MainMenuDropdown membershipRoles={membershipRoles} /> : null
  return (
    <nav
      className="
        animate-header-from-top
        supports-backdrop-blur:bg-background/60
        fixed left-0 right-0 top-0 z-20
        border-b bg-background-header text-foreground-header backdrop-blur
        w-full flex py-2.5 px-5 justify-between
        "
    >
      <div className="flex items-center gap-x-2">
        <Link href={user ? slotsPath() : homePath()} className={buttonVariants({ variant: "ghost" })}>
          <Image src={"/images/trisul.png"} alt={"no image meer"} height="42" width="42" className="" />
          {/* <YogaTabler /> */}
          <h1 className="text-lg font-semibold hidden md:flex">Ganeshyoga Booking</h1>
          <h1 className="text-lg font-semibold md:hidden">GBS</h1>
        </Link>
      </div>

      <div className="flex items-center gap-x-2">
        <LocaleSwitcher />
        <ThemeSwitcher />
        {accountItems}
        {mainmenu}
      </div>
    </nav>
  )
}

export { Header }
