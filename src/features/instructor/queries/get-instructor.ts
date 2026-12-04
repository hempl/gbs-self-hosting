import { prisma } from "@/lib/prisma"

export const getInstructor = async (instructorId: string) => {
  const instructor = await prisma.instructor.findUnique({
    where: {
      id: instructorId,
    },
  })

  if (!instructor) {
    return null
  }

  return instructor
}
