import { prisma } from "@/lib/prisma"

export const getSlot = async (id: string) => {
  return await prisma.slot.findUnique({
    where: {
      id,
    },
    include: {
      user: {
        select: { username: true },
      },
      course: {
        select: { id: true, title: true, organizationId: true },
      },
      instructor: {
        select: { nickName: true },
      },
      location: {
        select: { shortName: true },
      },
    },
  })
}
