// Get the full source code, including the theme and Tailwind config:
// https://github.com/resend/react-email/tree/canary/apps/demo/emails

import { format } from "date-fns"
import { createTranslator, Locale } from "next-intl"
import { Body, Button, Head, Html, pixelBasedPreset, Preview, Row, Section, Tailwind, Text } from "react-email"
import {
  BookerAddressData,
  SlotLabel,
  SlotMajorUpdate,
  SlotStudioCancelAction,
} from "@/features/slot/actions/notify-bookers"
import { getLocaleObjByLocaleStr } from "@/lib/date-fns"
import { mybookingsPath } from "@/paths"
import { getBaseUrl } from "@/utils/url"

interface EmailBookerNotifyProps {
  slotLabel: SlotLabel
  bookerAddressData: BookerAddressData
  majorUpdate?: SlotMajorUpdate
  studioCancelAction?: SlotStudioCancelAction
  locale: Locale
}

export const EmailBookerNotify = async ({
  slotLabel,
  bookerAddressData,
  majorUpdate,
  studioCancelAction,
  locale,
}: EmailBookerNotifyProps) => {
  // const previewText = `Join ${invitedByUsername} on Vercel`
  const { default: deMessages } = await import(`@/messages/de.json`)

  const { default: enMessages } = await import(`@/messages/en.json`)

  const localeStr = getLocaleObjByLocaleStr(locale)
  let messages
  if (locale === "de") {
    messages = deMessages
  } else {
    messages = enMessages
  }

  const url = `${getBaseUrl()}${mybookingsPath()}`

  const t = createTranslator({
    messages: messages,
    // messages: await import(`../../messages/${locale}`),
    namespace: "EmailBookerNotifyText",
    locale: locale,
  })
  return (
    <Html>
      <Head />
      <Tailwind
        config={{
          presets: [pixelBasedPreset],
        }}
      >
        <Body className="mx-auto my-auto bg-green-50 px-2 font-sans">
          <Section className="my-4">
            <Row>
              <Text className="m-0 font-semibold text-[20px] text-green-900 leading-7">
                {t("welcome-text", { username: bookerAddressData.username })}
              </Text>
              <Text className="mt-2 text-[16px] text-gray-500 leading-6">
                {t("you-get-this-email-because-there-was")}
              </Text>
              <Text className="m-0 font-semibold text-[20px] text-green-900">{slotLabel.courseTitle}</Text>

              <Text className="m-0 mt-2 font-semibold text-[16px] text-gray-500">
                {format(slotLabel.occurDate, "PPPP", { locale: localeStr })}
              </Text>
            </Row>
            {majorUpdate ? (
              <>
                <Row className="mt-2 gap-y-2">
                  <Text className="mt-8 text-[20px] text-red-800 leading-6">{t("attention-times-have-changed")}</Text>
                </Row>
                <Row>
                  <Text className="mt-4 mb-0 text-[16px] text-gray-500 leading-6">{t("all-information-on-slot")}</Text>
                  <Button
                    href={`${url}/${bookerAddressData.bookingId}/cancel`}
                    className=" bg-green-800 rounded text-white p-2 mt-4"
                  >
                    {t("go-to-my-bookings")}
                  </Button>
                </Row>
              </>
            ) : null}
            {studioCancelAction ? (
              <>
                <Row className="mt-2">
                  <Text className="mt-8 text-[20px] text-red-800 leading-6">{t("attention-slot-was-cancelled")}</Text>
                  <Text className="m-0 text-[16px] text-gray-500 leading-6">
                    {t("we-regret-that-we-had-to-cancel-this-slot-from-studio-side")}
                  </Text>
                  <Text className="border bg-white rounded-lg mt-4 p-3 text-[16px] text-gray-500">
                    {studioCancelAction.reason}
                  </Text>
                </Row>
              </>
            ) : null}
            {!majorUpdate ? (
              <Row>
                <Text className="mt-4 mb-0 text-[16px] text-gray-500 leading-6">
                  {t("all-information-on-your-actual-bookings")}
                </Text>
                <Button href={url} className=" bg-green-800 rounded text-white p-2 mt-4">
                  {t("go-to-my-bookings")}
                </Button>
              </Row>
            ) : null}
          </Section>
        </Body>
      </Tailwind>
    </Html>
  )
}

EmailBookerNotify.PreviewProps = {
  slotLabel: {
    courseTitle: "Asanas with Ganesh",
    occurDate: new Date(2027, 7, 5, 10, 0, 0),
    endDate: new Date(2027, 7, 5, 11, 30, 0),
  },
  bookerAddressData: { bookingId: "cmvtqf0u8000501upi0kg9rjw", username: "Hardy Humpel", email: "h.empl@me.com" },
  majorUpdate:
    // undefined,
    {
      occurDateChange: { oldDate: new Date(2027, 7, 5, 10, 0, 0), newDate: new Date(2027, 7, 6, 11, 0, 0) },
      endDateChange: { oldDate: new Date(2027, 7, 5, 11, 30, 0), newDate: new Date(2027, 7, 6, 12, 30, 0) },
    },
  studioCancelAction: undefined,
  // { reason: "Ganesh hat Uni!" },
  locale: "de",
} as EmailBookerNotifyProps

export default EmailBookerNotify
