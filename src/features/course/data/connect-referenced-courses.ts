import { prisma } from "@/lib/prisma"

export const connectReferencedCourses = async (courseId: string, courseIds: string[]) => {
  await prisma.course.update({
    where: {
      id: courseId,
    },
    data: {
      referencedCourses: {
        connect: courseIds.map((id) => {
          return {
            id,
          }
        }),
      },
    },
  })
}
