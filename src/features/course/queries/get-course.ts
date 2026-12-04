import { getAuth } from "@/features/auth/actions/get-auth"
import { isOwner } from "@/features/auth/utils/is-owner"
import { prisma } from "@/lib/prisma"
import { getCoursePermissions } from "../permissions/get-course-permissions"

export const getCourse = async (id: string) => {
  const { user } = await getAuth()

  const course = await prisma.course.findUnique({
    where: {
      id,
    },
    include: {
      user: {
        select: {
          username: true,
        },
      },
    },
  })

  if (!course) {
    return null
  }

  const permissions = await getCoursePermissions({
    organizationId: course.organizationId,
    userId: user?.id,
  })

  return {
    ...course,
    isOwner: isOwner(user, course),
    permissions: {
      canCreateCourse: !!permissions.canCreateCourse,
      canReadCourse: true,
      canUpdateCourse: !!permissions.canUpdateCourse,
      canDeleteCourse: !!permissions.canDeleteCourse,
    },
  }
}
