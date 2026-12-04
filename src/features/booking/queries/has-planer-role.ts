import { hasMembershipRole } from "@/features/membership/utils/has-membership-role"
import { prisma } from "@/lib/prisma"

export const hasPlannerRole = async (userId: string) => {
  const activeMembership = await prisma.membership.findFirst({
    where: {
      userId,
      isActive: true,
    },
    include: { roleSet: true },
  })

  if (!activeMembership || !activeMembership.roleSet) {
    return false
  }

  if (!hasMembershipRole(activeMembership.roleSet, "PLANNER")) {
    return false
  }
  return true
}
