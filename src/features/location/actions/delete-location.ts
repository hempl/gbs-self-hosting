"use server"

import { revalidatePath } from "next/cache"
import { getTranslations } from "next-intl/server"
import { fromErrorToActionState, toActionState } from "@/components/form/utils/to-action-state"
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect"
import { getAdminOrRedirect } from "@/features/membership/queries/get-admin-or-redirect"
import { prisma } from "@/lib/prisma"
import { locationsPath } from "@/paths"

export const deleteLocation = async (id: string, organizationId: string) => {
  await getAuthOrRedirect()
  await getAdminOrRedirect(organizationId)

  const t = await getTranslations("deleteLocation")

  const location = await prisma.location.findUnique({
    where: { id },
  })

  if (!location) {
    return toActionState("ERROR", t("ERROR-Not-authorized"))
  }

  try {
    await prisma.location.delete({
      where: { id },
    })
  } catch (error) {
    return fromErrorToActionState(error)
  }

  revalidatePath(locationsPath(organizationId))

  return toActionState("SUCCESS", t("MESSAGE-Location-deleted"))
}
