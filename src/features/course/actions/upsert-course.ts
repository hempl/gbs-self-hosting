"use server"

import { CourseStatus } from "@prisma/enums"
import { revalidatePath } from "next/cache"
import { getLocale, getTranslations } from "next-intl/server"
import { z } from "zod"
import { setCookieByKey } from "@/actions/cookies"
import { ActionState, fromErrorToActionState, toActionState } from "@/components/form/utils/to-action-state"
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect"
import { getPlannerOrRedirect } from "@/features/slot/queries/get-planner-or-redirect"
import { redirect } from "@/i18n/navigation"
import { prisma } from "@/lib/prisma"
import { coursePlanPath, planCoursesPath } from "@/paths"
import { getCoursePermissions } from "../permissions/get-course-permissions"

export const upsertCourse = async (id: string | undefined, _actionState: ActionState, formData: FormData) => {
  const { user, activeOrganization } = await getAuthOrRedirect()
  await getPlannerOrRedirect()
  const t = await getTranslations("upsertCourse")

  const upsertCourseSchema1 = z.object({
    title: z
      .string()
      .min(1, { message: t("MESSAGE-Is-required") })
      .max(191),
    content: z
      .string()
      .min(1, { message: t("MESSAGE-Is-required") })
      .max(1024),
    description: z.string().max(2048),
  })

  const upsertCourseSchema2 = z.object({
    status: z.string(),
  })

  try {
    let status: CourseStatus = "ACTIVE"
    if (id) {
      const course = await prisma.course.findUnique({
        where: {
          id,
        },
      })

      if (!course) {
        return toActionState("ERROR", t("ERROR-Not-authorized"))
      }

      const permissions = await getCoursePermissions({ organizationId: course.organizationId, userId: user.id })

      if (!permissions.canUpdateCourse) {
        return toActionState("ERROR", t("ERROR-Not-authorized"))
      }

      if (course.status === "ARCHIVED") {
        const data1 = upsertCourseSchema2.parse({
          status: formData.get("status") as string,
        })
        status = data1.status as CourseStatus
      }
    }

    const permissions = await getCoursePermissions({ organizationId: activeOrganization?.id, userId: user.id })

    if (!permissions.canUpdateCourse) {
      return toActionState("ERROR", t("ERROR-Not-authorized"))
    }

    const data = upsertCourseSchema1.parse({
      title: formData.get("title"),
      content: formData.get("content"),
      description: formData.get("description"),
    })

    const dbData = {
      ...data,
      status: status,
      userId: user.id,
    }

    await prisma.course.upsert({
      where: {
        id: id || "",
      },
      update: dbData,
      create: { ...dbData, organizationId: activeOrganization!.id },
    })
  } catch (error) {
    return fromErrorToActionState(error, formData)
  }
  revalidatePath(planCoursesPath())
  if (id) {
    await setCookieByKey("toast", t("MESSAGE-Course-updated"))
    return redirect({ href: coursePlanPath(id), locale: await getLocale() })
  }
  return toActionState("SUCCESS", t("SUCCESS-Course-created"))
}
