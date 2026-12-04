import { prisma } from "@/lib/prisma"

export const getCourseInfo = async (id: string) => {
  const course = await prisma.course.findUnique({
    where: {
      id,
    },
    include: {
      user: {
        select: { username: true },
      },
    },
  })

  if (!course) {
    return null
  }

  return {
    ...course,
    isOwner: false,
    permissions: {
      canCreateCourse: false,
      canReadCourse: true,
      canUpdateCourse: false,
      canDeleteCourse: false,
    },
  }
}
