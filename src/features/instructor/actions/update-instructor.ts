"use server"

import { Instructor } from "@prisma/client"
import { getLocale, getTranslations } from "next-intl/server"
import z from "zod"
import { setCookieByKey } from "@/actions/cookies"
import { ActionState, fromErrorToActionState } from "@/components/form/utils/to-action-state"
import { getAdminOrRedirect } from "@/features/membership/queries/get-admin-or-redirect"
import { redirect } from "@/i18n/navigation"
import { prisma } from "@/lib/prisma"
import { instructorsPath } from "@/paths"

export const updateInstructor = async (
  organizationId: string,
  instructor: Instructor,
  _actionState: ActionState,
  formData: FormData,
) => {
  await getAdminOrRedirect(organizationId)
  const t = await getTranslations("updateInstructor")

  const updateInstructorSchema = z.object({
    nickName: z
      .string()
      .min(1, { message: t("is-required") })
      .max(191),
    longName: z
      .string()
      // .min(1)
      .max(191),
  })
  try {
    const data = updateInstructorSchema.parse({
      nickName: formData.get("nickName"),
      longName: formData.get("longName"),
    })

    await prisma.instructor.update({
      where: { id: instructor.id },
      data: { nickName: data.nickName, longName: data.longName },
    })
  } catch (error) {
    return fromErrorToActionState(error)
  }

  await setCookieByKey("toast", t("instructor-updated"))
  return redirect({ href: instructorsPath(organizationId), locale: await getLocale() })
}
