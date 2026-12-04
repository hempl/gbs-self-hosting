// import "@/messages/de.json"
import { LucideNotebookPen } from "lucide-react"
import { createTranslator, Locale } from "next-intl"
import { Body, Button, Head, Html, pixelBasedPreset, Row, Section, Tailwind, Text } from "react-email"
import { Yoga } from "@/myicons/yoga"
import { mybookingsPath, slotsEventsPath, slotsPath } from "@/paths"
import { getBaseUrl } from "@/utils/url"

type EmailWelcomeProps = {
  username: string
  organizationName: string
  email: string
  url: string
  locale: Locale
}

const EmailWelcome = async ({ username, email, organizationName, url, locale }: EmailWelcomeProps) => {
  const { default: deMessages } = await import(`@/messages/de.json`)

  const { default: enMessages } = await import(`@/messages/en.json`)

  let messages
  if (locale === "de") {
    messages = deMessages
  } else {
    messages = enMessages
  }
  // console.log(`in EmailWelcome: username=${username}`)
  const t = createTranslator({
    messages: messages,
    // messages: await import(`../../messages/${locale}`),
    namespace: "EmailWelcomeText",
    locale: locale,
  })

  const navItems = [
    {
      rolesNeeded: ["MEMBER"],
      title: t("book-courses"),
      icon: <LucideNotebookPen />,
      href: getBaseUrl() + slotsPath(),
    },
    {
      rolesNeeded: ["MEMBER"],
      title: t("my-bookings"),
      icon: <Yoga />,
      href: getBaseUrl() + mybookingsPath(),
    },
  ]
  const bookCoursesNavItem = navItems[0]
  const myBookingsNavItem = navItems[1]

  return (
    <Html>
      <Tailwind
        config={{
          presets: [pixelBasedPreset],
        }}
      >
        <Head />
        <Body className="mx-auto my-auto bg-green-50 px-2 font-sans">
          <Section className="my-4">
            <Row>
              <Text className="m-0 font-semibold text-[20px] text-green-900 leading-7">
                {t("welcome-text", { username })}!
              </Text>
              <Text className="mt-2 text-[16px] text-gray-500 leading-6">
                {t.rich("you-have-successfully-verified", {
                  email: email,
                  organization: organizationName,
                  b: (chunks) => <span className="font-bold">{chunks}</span>,
                })}
              </Text>
              <Text className="mt-2 text-[16px] text-gray-500 leading-6">
                {t.rich("if-you-are-interested-in-yogateacher-training", {
                  b: (chunks) => <span className="font-extrabold forground-color: text-green-900">{chunks}</span>,
                })}
              </Text>
              <Button href={url} className="bg-green-800 rounded text-white p-2 m-2">
                {t("book-events")}
              </Button>
              {/* <Separator className="mb-2 mt-2" /> */}

              <div className="mt-2 text-[16px] text-gray-500 leading-6">
                {t.rich("the-whole-program-menu-item", {
                  organization: organizationName,
                  b: (chunks) => <span className="font-bold">{chunks}</span>,
                })}
                <div className="flex gap-2 mt-2 text-green-900 font-bold">
                  {bookCoursesNavItem.icon} <span>{bookCoursesNavItem.title}</span>
                </div>
              </div>
              <div className="mt-2 text-[16px] text-gray-500 leading-6">
                {t.rich("after-successful-booking-mybooking-menu-item", {
                  organization: organizationName,
                  b: (chunks) => <span className="font-bold">{chunks}</span>,
                })}
                <div className="flex gap-2 mt-2 text-green-900 font-bold">
                  {myBookingsNavItem.icon} <span>{myBookingsNavItem.title}</span>
                </div>
              </div>

              <Text className="m-0 mt-8 font-semibold text-[20px] text-green-900 leading-7">
                {t("we-hope-to-see-you", {})}
              </Text>
            </Row>
          </Section>
        </Body>
      </Tailwind>
    </Html>
  )
}

EmailWelcome.PreviewProps = {
  username: "Helmut",
  email: "helmut.empl@byom.de",
  organizationName: "Ganeshyoga.de",
  url: getBaseUrl() + slotsEventsPath(),
  locale: "en",
}

export default EmailWelcome
