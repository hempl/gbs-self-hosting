"use server"

import { Location } from "@prisma/client"
import { getLocale, getTranslations } from "next-intl/server"
import z from "zod"
import { setCookieByKey } from "@/actions/cookies"
import { ActionState, fromErrorToActionState } from "@/components/form/utils/to-action-state"
import { getAdminOrRedirect } from "@/features/membership/queries/get-admin-or-redirect"
import { redirect } from "@/i18n/navigation"
import { prisma } from "@/lib/prisma"
import { locationsPath } from "@/paths"

export const updateLocation = async (
  organizationId: string,
  location: Location,
  _actionState: ActionState,
  formData: FormData,
) => {
  await getAdminOrRedirect(organizationId)
  const t = await getTranslations("updateLocation")

  const updateLocationSchema = z.object({
    shortName: z
      .string()
      .min(1, { message: t("is-required") })
      .max(191),
    address: z
      .string()
      // .min(1)
      .max(191),
    room: z
      .string()
      // .min(1)
      .max(191),
  })

  try {
    const data = updateLocationSchema.parse({
      shortName: formData.get("shortName"),
      address: formData.get("address"),
      room: formData.get("room"),
    })

    await prisma.location.update({
      where: { id: location.id },
      data: { shortName: data.shortName, address: data.address, room: data.room },
    })
  } catch (error) {
    return fromErrorToActionState(error)
  }

  await setCookieByKey("toast", t("location-updated"))
  return redirect({ href: locationsPath(organizationId), locale: await getLocale() })
}
