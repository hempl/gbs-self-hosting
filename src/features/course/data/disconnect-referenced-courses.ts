import { prisma } from "@/lib/prisma"

export const disconnectReferencedCourses = async (courseId: string, courseIds: string[]) => {
  await prisma.course.update({
    where: {
      id: courseId,
    },
    data: {
      referencedCourses: {
        disconnect: courseIds.map((id) => ({
          id,
        })),
      },
    },
  })
}
