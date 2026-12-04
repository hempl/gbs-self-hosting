"use server"

import { prisma } from "@/lib/prisma"

export const getMembershipsOfAllUsers = async (organizationId: string) => {
  return await prisma.membership.findMany({
    where: {
      organizationId,
    },
    include: {
      user: {
        select: {
          username: true,
          email: true,
          emailVerified: true,
        },
      },
      roleSet: {
        select: {
          id: true,
          adminRole: true,
          instructorRole: true,
          memberRole: true,
          plannerRole: true,
        },
      },
    },
  })
}
