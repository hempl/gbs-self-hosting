import { getTranslations } from "next-intl/server"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { getAuth } from "@/features/auth/actions/get-auth"
import { getActiveOrganization } from "@/features/organization/queries/get-active-organization"
import { Link } from "@/i18n/navigation"
import { slotsEventsPath } from "@/paths"
import { MenuNavItemsServer } from "../../_navigation/menu-nav-items-server"

const WelcomeAfterRegistrationPage = async () => {
  const t = await getTranslations("WelcomeAfterRegistrationPage")
  const { user } = await getAuth()
  const organization = await getActiveOrganization()
  const navItems = await MenuNavItemsServer()
  const bookCoursesNavItem = navItems[1]
  const myBookingsNavItem = navItems[2]

  // console.log(`in WelcomeAfterRegistrationPage: username=${user ? user.username : "Hugo"}`)

  return (
    <div className="flex-1 flex flex-col justify-center items-center">
      <Card className="md:text-sm p-4 flex-1 flex flex-col max-w-145 gap-y-2">
        <div className="font-bold text-lg forground-color: text-green-900">
          {t("welcome-text", { username: user ? user.username : "" })}!
        </div>
        <div className="text-muted-foreground">
          {t.rich("you-have-successfully-verified", {
            email: user ? user.email : "suppressed",
            organization: organization?.name ? organization.name : "suppressed",
            b: (chunks) => <span className="font-bold">{chunks}</span>,
          })}
        </div>
        <Separator className="mt-2" />
        <div className="text-muted-foreground">
          {t.rich("if-you-are-interested-in-yogateacher-training", {
            b: (chunks) => <span className="font-extrabold forground-color: text-green-900">{chunks}</span>,
          })}
        </div>
        <Button className="text-sm" variant={"default"}>
          <Link prefetch href={slotsEventsPath()}>
            {t("book-events")}
          </Link>
        </Button>
        <Separator className="mb-2 mt-2" />

        <div className="text-muted-foreground">
          {t.rich("the-whole-program-menu-item", {
            organization: organization?.name ? organization.name : "suppressed",
            b: (chunks) => <span className="font-bold">{chunks}</span>,
          })}

          <Link className="flex gap-2 mt-2 font-bold" href={bookCoursesNavItem.href}>
            {bookCoursesNavItem.icon} <span>{bookCoursesNavItem.title}</span>
          </Link>
        </div>
        <div className="text-muted-foreground">
          {t.rich("after-successful-booking-mybooking-menu-item", {
            organization: organization?.name ? organization.name : "suppressed",
            b: (chunks) => <span className="font-bold">{chunks}</span>,
          })}
          <Link className="flex gap-2 mt-2 font-bold" href={myBookingsNavItem.href}>
            {myBookingsNavItem.icon}
            <span>{myBookingsNavItem.title}</span>
          </Link>
        </div>
        <Separator className="mb-2 mt-2" />
        <div className="text-muted-foreground font-bold text-lg">{t("we-hope-to-see-you", {})}</div>
      </Card>
    </div>
  )
}

export default WelcomeAfterRegistrationPage
