"use server"

import { CourseStatus } from "@prisma/client"
import { revalidatePath } from "next/cache"
import { getTranslations } from "next-intl/server"
import { fromErrorToActionState, toActionState } from "@/components/form/utils/to-action-state"
import { getPlannerOrRedirect } from "@/features/slot/queries/get-planner-or-redirect"
import { prisma } from "@/lib/prisma"
import { planCoursesPath } from "@/paths"
import { getCoursePermissions } from "../permissions/get-course-permissions"

export const updateCourseStatus = async (courseId: string, status: CourseStatus) => {
  const { user } = await getPlannerOrRedirect()
  const t = await getTranslations("updateCourseStatus")

  try {
    if (courseId) {
      const course = await prisma.course.findUnique({
        where: {
          id: courseId,
        },
      })

      if (!course) {
        return toActionState("ERROR", t("ERROR-Not-authorized"))
      }

      const permissions = await getCoursePermissions({ organizationId: course.organizationId, userId: user.id })

      if (!permissions.canUpdateCourse) {
        return toActionState("ERROR", t("ERROR-Not-authorized"))
      }
    }

    // TODO: if course.status is ACTIVE and should go to ARCHIVED then validate
    // if there are any slots with occurDate in the future,
    // if this slots have a not-empty bookings array,
    // if this bookings have status BOOKED.
    // If one of these sequenced tests evaluates to false you can set

    await prisma.course.update({
      where: {
        id: courseId,
      },
      data: {
        status,
      },
    })
  } catch (error) {
    return fromErrorToActionState(error)
  }

  revalidatePath(planCoursesPath())

  return toActionState("SUCCESS", t("SUCCESS-Status-updated"))
}
