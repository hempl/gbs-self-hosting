import { prisma } from "@/lib/prisma"
import { RoleSetDto } from "../types"

type GetMembershipRoleSet = {
  organizationId: string | undefined
  userId: string | undefined
}

export const getMembershipRoleSet = async ({
  organizationId,
  userId,
}: GetMembershipRoleSet): Promise<RoleSetDto | null> => {
  if (!organizationId || !userId) {
    return null
  }

  const membership = await prisma.membership.findUnique({
    where: {
      membershipId: {
        organizationId,
        userId,
      },
    },
    include: {
      roleSet: {
        select: { adminRole: true, memberRole: true, instructorRole: true, plannerRole: true },
      },
    },
  })

  if (!membership || !membership.roleSet) {
    return null
  }

  return membership.roleSet
}
