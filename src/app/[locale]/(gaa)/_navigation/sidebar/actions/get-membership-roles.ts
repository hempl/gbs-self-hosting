"use server"

import { RoleSetDto } from "@/features/membership/types"
import { prisma } from "@/lib/prisma"

export const getMembershipRoles = async (userId: string): Promise<RoleSetDto | null> => {
  const activeMembership = await prisma.membership.findFirst({
    where: {
      userId,
      isActive: true,
    },
    include: {
      roleSet: true,
    },
  })

  if (!activeMembership) {
    return null
  }

  return activeMembership.roleSet
}
