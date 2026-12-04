"use server"

import { revalidatePath } from "next/cache"
import { getTranslations } from "next-intl/server"
import { fromErrorToActionState, toActionState } from "@/components/form/utils/to-action-state"
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect"
import { getAdminOrRedirect } from "@/features/membership/queries/get-admin-or-redirect"
import { prisma } from "@/lib/prisma"
import { instructorsPath } from "@/paths"

export const deleteInstructor = async (id: string, organizationId: string) => {
  await getAuthOrRedirect()
  await getAdminOrRedirect(organizationId)

  const t = await getTranslations("deleteInstructor")

  const instructor = await prisma.instructor.findUnique({
    where: { id },
  })

  if (!instructor) {
    return toActionState("ERROR", t("ERROR-Not-authorized"))
  }

  try {
    await prisma.instructor.delete({
      where: { id },
    })
  } catch (error) {
    return fromErrorToActionState(error)
  }

  revalidatePath(instructorsPath(organizationId))

  return toActionState("SUCCESS", t("MESSAGE-Instructor-deleted"))
}
