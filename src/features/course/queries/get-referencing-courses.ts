import { prisma } from "@/lib/prisma"

export const getReferencingCourses = async (courseId: string) => {
  const course = await prisma.course.findUnique({
    where: { id: courseId },
    include: {
      referencingCourses: true,
    },
  })

  return course?.referencingCourses ?? []
}
