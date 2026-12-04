import { getLocale, getTranslations } from "next-intl/server"
import EmailBookerNotify from "@/emails/notification/email-booker-notify"
import { fromEmailAddress, resend } from "@/lib/resend"
import { BookerAddressData, SlotLabel, SlotMajorUpdate, SlotStudioCancelAction } from "../actions/notify-bookers"

type sendBookerNotifyEmailArgs = {
  slotLabel: SlotLabel
  bookerAddressData: BookerAddressData
  majorUpdate?: SlotMajorUpdate
  studioCancelAction?: SlotStudioCancelAction
}
export const sendBookerNotifyEmail = async (args: sendBookerNotifyEmailArgs) => {
  const t = await getTranslations("sendBookerNotifyEmail")
  const { slotLabel, bookerAddressData, majorUpdate, studioCancelAction } = args

  const locale = await getLocale()

  return await resend.emails.send({
    from: fromEmailAddress(),
    to: bookerAddressData.email,
    subject: t("slot-update-information-from-ganeshyoga-booking-system"),
    react: (
      <EmailBookerNotify
        slotLabel={slotLabel}
        bookerAddressData={bookerAddressData}
        majorUpdate={majorUpdate}
        studioCancelAction={studioCancelAction}
        locale={locale}
      />
    ),
  })
}
