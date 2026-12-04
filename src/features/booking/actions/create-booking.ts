"use server"

import { revalidatePath } from "next/cache"
import { getLocale, getTranslations } from "next-intl/server"
import z from "zod"
import { setCookieByKey } from "@/actions/cookies"
import { ActionState, fromErrorToActionState, toActionState } from "@/components/form/utils/to-action-state"
import { getAuth } from "@/features/auth/actions/get-auth"
import { getActiveOrganization } from "@/features/organization/queries/get-active-organization"
import { getSlot } from "@/features/slot/queries/get-slot"
import { redirect } from "@/i18n/navigation"
import { prisma } from "@/lib/prisma"
import { mybookingsPath, slotsPath } from "@/paths"

export const createBooking = async (slotId: string, _actionState: ActionState, formData: FormData) => {
  const t = await getTranslations("createBooking")

  const { user } = await getAuth()
  if (!user) {
    return toActionState("ERROR", t("ERROR-Not-authorized"), formData)
  }

  // legalNoticeAccepted
  const createBookingSchema = z.object({
    legalNoticeAccepted: z.coerce.boolean().refine((val) => val === true, {
      message: t("MESSAGE-You-have-to-accept-legal-terms"),
    }),
  })

  try {
    const { legalNoticeAccepted } = createBookingSchema.parse({
      legalNoticeAccepted: formData.get("legalNoticeAccepted"),
    })

    const slot = await getSlot(slotId)
    const activeOrganization = await getActiveOrganization()

    if (!slot || !activeOrganization) {
      return toActionState("ERROR", t("ERROR-Not-authorized"))
    }

    // Check, if slot is bookable and not yet archivied.
    if (slot.status === "ARCHIVED") {
      return toActionState("ERROR", t("ERROR-Slot-archived"))
    }

    // Check, if there exists already a booking of this user for this slot.
    const doublicate = await prisma.booking.findFirst({
      where: {
        slotId: slot.id,
        userId: user.id,
        status: "BOOKED",
      },
    })

    if (doublicate) {
      return toActionState("ERROR", t("ERROR-User-is-already-booked"))
    }

    // Check, if this slot is not full yet
    const slotFull = !slot.totalBooked || !slot.totalCapacity ? false : slot.totalCapacity - slot.totalBooked <= 0

    if (slotFull) {
      return toActionState("ERROR", t("ERROR-Slot-is-already-full"))
    }

    await prisma.$transaction([
      prisma.slot.update({
        where: {
          id: slot.id,
        },
        data: {
          totalBooked: !slot.totalBooked ? 1 : slot.totalBooked + 1,
        },
      }),

      prisma.booking.create({
        data: {
          organizationId: activeOrganization.id,
          slotId: slot.id,
          userId: user.id,
          legalNoticeAccepted: legalNoticeAccepted,
        },
      }),
    ])
  } catch (error) {
    return fromErrorToActionState(error)
  }

  revalidatePath(mybookingsPath())
  await setCookieByKey("toast", t("SUCCESS-Booking-data-created"))
  return redirect({ href: slotsPath(), locale: await getLocale() })
}
