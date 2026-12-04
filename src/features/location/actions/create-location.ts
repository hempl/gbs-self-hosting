"use server"

import { revalidatePath } from "next/cache"
import { getTranslations } from "next-intl/server"
import z from "zod"
import { ActionState, fromErrorToActionState, toActionState } from "@/components/form/utils/to-action-state"
import { getAdminOrRedirect } from "@/features/membership/queries/get-admin-or-redirect"
import { prisma } from "@/lib/prisma"
import { locationsPath } from "@/paths"

export const createLocation = async (organizationId: string, _actionState: ActionState, formData: FormData) => {
  const t = await getTranslations("createLocation")
  const createLocationSchema = z.object({
    shortName: z
      .string()
      .min(1, { message: t("is-required") })
      .max(191),
    address: z
      .string()
      // .min(1, { message: t("is-required") })
      .max(191),
    room: z
      .string()
      // .min(1, { message: t("is-required") })
      .max(191),
  })
  await getAdminOrRedirect(organizationId)

  try {
    const { shortName, address, room } = createLocationSchema.parse({
      shortName: formData.get("shortName"),
      address: formData.get("address"),
      room: formData.get("room"),
    })

    await prisma.location.create({
      data: {
        shortName,
        address,
        room,
        organizationId,
      },
    })
  } catch (error) {
    return fromErrorToActionState(error)
  }

  revalidatePath(locationsPath(organizationId))

  return toActionState("SUCCESS", t("SUCCESS-Location-data-created"))
}
