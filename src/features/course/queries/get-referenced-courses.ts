import { prisma } from "@/lib/prisma"

export const getReferencedCourses = async (courseId: string) => {
  const course = await prisma.course.findUnique({
    where: { id: courseId },
    include: {
      referencedCourses: true,
    },
  })

  return course?.referencedCourses ?? []
}
