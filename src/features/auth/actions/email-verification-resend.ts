"use server"
import { getTranslations } from "next-intl/server"
import { fromErrorToActionState, toActionState } from "@/components/form/utils/to-action-state"
import { getBaseUrl } from "@/utils/url"
import { sendEmailVerification } from "../emails/send-email-verification"
import { getAuthOrRedirect } from "../queries/get-auth-or-redirect"
import { generateEmailVerificationCode } from "../utils/generate-email-verification-code"

export const emailVerificationResend = async () => {
  const t = await getTranslations("emailVerificationResend")
  const { user } = await getAuthOrRedirect({
    checkEmailVerified: false,
    checkOrganization: false,
    checkActiveOrganization: false,
  })

  try {
    const verificationCode = await generateEmailVerificationCode(user.id, user.email)
    const verificationLink =
      getBaseUrl() + `/api/email-verification?id=${user.id}&email=${user.email}&code=${verificationCode}`
    const result = await sendEmailVerification(user.username, user.email, verificationLink, verificationCode)

    if (result.error) {
      return toActionState("ERROR", t("ERROR-Failed-to-send-verification-email"))
    }
  } catch (error) {
    return fromErrorToActionState(error)
  }

  return toActionState("SUCCESS", t("SUCCESS-Verification-email-has-been-sent"))
}
