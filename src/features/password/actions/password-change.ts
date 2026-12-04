"use server"
import { getTranslations } from "next-intl/server"
import { z } from "zod"
import { ActionState, fromErrorToActionState, toActionState } from "@/components/form/utils/to-action-state"
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect"
import { sendEmailPasswordReset } from "../emails/send-email-password-reset"
import { generatePasswordResetLink } from "../utils/generate-password-reset-link"
import { verifyPasswordHash } from "../utils/hash-and-verify"

export const passwordChange = async (_actionState: ActionState, formData: FormData) => {
  const auth = await getAuthOrRedirect()

  const t = await getTranslations("passwordChange")

  const passwordChangeSchema = z.object({
    password: z
      .string()
      .min(6, { message: t("MESSAGE-Password-length-at-least-6-characters") })
      .max(191),
  })
  try {
    const { password } = passwordChangeSchema.parse({ password: formData.get("password") })

    const validPassword = await verifyPasswordHash(auth.user.passwordHash, password)

    if (!validPassword) {
      return toActionState("ERROR", t("ERROR-Incorrect-password"))
    }

    const passwordResetLink = await generatePasswordResetLink(auth.user.id)
    await sendEmailPasswordReset(auth.user.username, auth.user.email, passwordResetLink)
  } catch (error) {
    return fromErrorToActionState(error, formData)
  }
  return toActionState("SUCCESS", t("SUCCESS-Check-your-email-for-a-reset-link"))
}
