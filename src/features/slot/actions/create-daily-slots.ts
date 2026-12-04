"use server"

import { add } from "date-fns"
import { revalidatePath } from "next/cache"
import { getTranslations } from "next-intl/server"
import { z } from "zod"
import { ActionState, fromErrorToActionState, toActionState } from "@/components/form/utils/to-action-state"
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect"
import { getInstructor } from "@/features/instructor/queries/get-instructor"
import { getLocation } from "@/features/location/queries/get-location"
import { getActiveOrganization } from "@/features/organization/queries/get-active-organization"
import { prisma } from "@/lib/prisma"
import { slotsGenerateDailyPath } from "@/paths"
import { addMinutesToOccurDate } from "@/utils/date-time-helpers"
import { getPlannerOrRedirect } from "../queries/get-planner-or-redirect"

export const createDailySlots = async (courseId: string, _actionState: ActionState, formData: FormData) => {
  const { user } = await getAuthOrRedirect()
  await getPlannerOrRedirect()

  const t = await getTranslations("createDailySlots")

  const createDailySlotsSchema = z.object({
    numberOfSlots: z.coerce.number().positive(),
    fromDate: z.string(),
    toDate: z.string(),
    startTime: z.string(),
    lengthInMinutes: z.coerce.number().positive(),
    totalCapacity: z.coerce.number().positive(),
    instructor: z.string(),
    location: z.string(),
    content: z
      .string()
      .min(0, { message: t("MESSAGE-optional-hint") })
      .max(1024),
  })

  try {
    const data = createDailySlotsSchema.parse({
      numberOfSlots: formData.get("numberOfSlots"),
      fromDate: formData.get("fromDate"),
      toDate: formData.get("toDate"),
      startTime: formData.get("startTime"),
      content: formData.get("content"),
      occurDate: formData.get("occurDate") as string,
      lengthInMinutes: formData.get("lengthInMinutes"),
      totalCapacity: formData.get("totalCapacity"),
      instructor: formData.get("instructor"),
      location: formData.get("location"),
    })

    const startTimeDate = new Date(data.startTime)
    const startTimeHours = startTimeDate.getHours()
    const startTimeMinutes = startTimeDate.getMinutes()
    const occurDate = new Date(formData.get("fromDate") as string)
    occurDate.setHours(startTimeHours, startTimeMinutes)

    const organizationId = (await getActiveOrganization())?.id

    if (!organizationId) {
      return toActionState("ERROR", t("ERROR-Not-authorized"))
    }

    // Instructor valid?
    const instructor = await getInstructor(data.instructor)
    const instructorId = !instructor ? null : instructor.id

    // Location valid?
    const location = await getLocation(data.location)
    const locationId = !location ? null : location.id

    type SlotCreateInput = {
      occurDate: Date
      endDate: Date
      lengthInMinutes: number
      totalCapacity: number
      instructorId: string | null
      locationId: string | null
      content: string
      userId: string
      courseId: string
    }

    const slots: SlotCreateInput[] = []

    for (let _i = 0; _i < data.numberOfSlots; _i++) {
      slots.push({
        occurDate: add(occurDate, { days: _i }),
        endDate: add(
          addMinutesToOccurDate({ occurDate: occurDate, startTime: occurDate, minutes: data.lengthInMinutes }),
          { days: _i },
        ),
        lengthInMinutes: data.lengthInMinutes,
        totalCapacity: data.totalCapacity,
        instructorId,
        locationId,
        content: data.content,
        userId: user.id,
        courseId,
      })
    }

    await Promise.all(
      slots.map(async (slot) => {
        await prisma.slot.create({
          data: slot,
          include: {
            user: true,
          },
        })
      }),
    )
  } catch (error) {
    console.log(`in createDailySlotsForm: error=${JSON.stringify(error)}, formData=${JSON.stringify(formData)}`)
    return fromErrorToActionState(error, formData)
  }
  revalidatePath(slotsGenerateDailyPath(courseId))

  const actionState = toActionState("SUCCESS", t("SUCCESS-Slots-created"), undefined)

  return actionState
}
