"use server"

import { User } from "@prisma/client"
import { getLocale, getTranslations } from "next-intl/server"
import z from "zod"
import { setCookieByKey } from "@/actions/cookies"
import { ActionState, fromErrorToActionState, toActionState } from "@/components/form/utils/to-action-state"
import { getAuth } from "@/features/auth/actions/get-auth"
import { redirect } from "@/i18n/navigation"
import { prisma } from "@/lib/prisma"
import { accountProfilePath } from "@/paths"

export const updateProfile = async (userProfile: User, _actionState: ActionState, formData: FormData) => {
  const t = await getTranslations("updateProfile")
  const { user } = await getAuth()
  if (!user) {
    return toActionState("ERROR", t("ERROR-Not-authorized"), formData)
  }

  const updateProfileSchema = z.object({
    username: z
      .string()
      .min(1, { message: t("MESSAGE-Is-required") })
      .max(191),
  })

  try {
    const data = updateProfileSchema.parse({
      username: formData.get("username"),
    })

    await prisma.user.update({
      where: { id: user.id },
      data: { username: data.username },
    })
  } catch (error) {
    return fromErrorToActionState(error)
  }

  await setCookieByKey("toast", t("profile-updated"))
  return redirect({ href: accountProfilePath(), locale: await getLocale() })
}
