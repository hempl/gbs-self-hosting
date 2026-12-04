"use server"

import { revalidatePath } from "next/cache"
import { getTranslations } from "next-intl/server"
import z from "zod"
import { ActionState, fromErrorToActionState, toActionState } from "@/components/form/utils/to-action-state"
import { getAdminOrRedirect } from "@/features/membership/queries/get-admin-or-redirect"
import { prisma } from "@/lib/prisma"
import { instructorsPath } from "@/paths"

export const createInstructor = async (organizationId: string, _actionState: ActionState, formData: FormData) => {
  const t = await getTranslations("createInstructor")
  await getAdminOrRedirect(organizationId)
  const createInstructorSchema = z.object({
    nickName: z
      .string()
      .min(1, { message: t("is-required") })
      .max(191),
    longName: z
      .string()
      // .min(1, { message: t("is-required") })
      .max(191),
  })

  try {
    const { nickName, longName } = createInstructorSchema.parse({
      nickName: formData.get("nickName"),
      longName: formData.get("longName"),
    })

    await prisma.instructor.create({
      data: {
        nickName,
        longName,
        organizationId,
      },
    })
  } catch (error) {
    return fromErrorToActionState(error)
  }

  revalidatePath(instructorsPath(organizationId))

  return toActionState("SUCCESS", t("SUCCESS-Instructor-data-created"))
}
