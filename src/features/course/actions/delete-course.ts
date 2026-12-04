"use server"

import { getLocale, getTranslations } from "next-intl/server"
import { setCookieByKey } from "@/actions/cookies"
import { fromErrorToActionState, toActionState } from "@/components/form/utils/to-action-state"
import { getPlannerOrRedirect } from "@/features/slot/queries/get-planner-or-redirect"
import { redirect } from "@/i18n/navigation"
import { prisma } from "@/lib/prisma"
import { planCoursesPath } from "@/paths"
import { getCoursePermissions } from "../permissions/get-course-permissions"

export const deleteCourse = async (id: string) => {
  const t = await getTranslations("deleteCourse")
  const { user } = await getPlannerOrRedirect()

  type actionType = "DELETED" | "ARCHIVED"
  type resultType = {
    action: actionType
    message: string
  }

  let result: resultType

  try {
    const course = await prisma.course.findUnique({
      where: {
        id,
      },
      include: { slots: true },
    })

    if (!course) {
      return toActionState("ERROR", t("ERROR-Not-authorized"))
    }

    const permissions = await getCoursePermissions({ organizationId: course.organizationId, userId: user.id })

    if (!permissions.canDeleteCourse) {
      return toActionState("ERROR", t("ERROR-Not-authorized"))
    }

    const now = new Date()
    const activeSlots = course.slots.filter(
      (slot) => slot.status === "ACTIVE" && (slot.occurDate ? slot.occurDate > now : false),
    )
    if (activeSlots.length > 0) {
      return toActionState("ERROR", t("ERROR-Course-has-active-slots"))
    }

    if (course.slots.length === 0) {
      await prisma.course.delete({
        where: {
          id,
        },
      })

      result = { action: "DELETED", message: t("MESSAGE-Course-deleted") }

      // await setCookieByKey("toast", t("MESSAGE-Course-deleted"))
      // return redirect({ href: planCoursesPath(), locale: await getLocale() })
    } else {
      await prisma.course.update({
        where: {
          id,
        },
        data: {
          status: "ARCHIVED",
        },
      })
      result = { action: "ARCHIVED", message: t("MESSAGE-Course-archived") }
    }
    // await setCookieByKey("toast", t("MESSAGE-Course-archived"))
    // return redirect({ href: planCoursesPath(), locale: await getLocale() })
  } catch (error) {
    return fromErrorToActionState(error)
  }

  await setCookieByKey("toast", result.message)
  return redirect({ href: planCoursesPath(), locale: await getLocale() })
}
