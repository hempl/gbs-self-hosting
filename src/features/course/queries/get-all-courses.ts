import { getAuth } from "@/features/auth/actions/get-auth"
import { isOwner } from "@/features/auth/utils/is-owner"
import { getActiveOrganization } from "@/features/organization/queries/get-active-organization"
import { prisma } from "@/lib/prisma"
import { getCoursePermissions } from "../permissions/get-course-permissions"

export const getAllCourses = async (byOrganization: boolean) => {
  const { user } = await getAuth()
  const activeOrganization = await getActiveOrganization()
  const where = {
    ...(byOrganization && activeOrganization
      ? {
          organizationId: activeOrganization.id,
        }
      : {}),
  }

  const courses = await prisma.course.findMany({
    where,
    include: {
      user: {
        select: {
          username: true,
        },
      },
    },
  })

  const permissions = await getCoursePermissions({
    organizationId: activeOrganization?.id,
    userId: user?.id,
  })

  // const coursesWithActiveSlots = courses.filter(
  //   (course) => course.status === "ACTIVE" && courseHasActiveSlots(courseId),
  // )

  return {
    list: courses.map((course) => ({
      ...course,
      isOwner: isOwner(user, course),
      permissions: {
        canCreateCourse: permissions.canCreateCourse,
        canReadCourse: permissions.canReadCourse,
        canUpdateCourse: permissions.canUpdateCourse,
        canDeleteCourse: permissions.canDeleteCourse,
      },
    })),
  }
}
