import { prisma } from "@/lib/prisma"
import { RoleSetDto } from "../types"

type UpdateMembershipRoleSet = {
  organizationId: string
  userId: string
  roleSet: RoleSetDto
}
export const updateMembershipRoleSet = async ({ organizationId, userId, roleSet }: UpdateMembershipRoleSet) => {
  const membership = await prisma.membership.findUnique({
    where: {
      membershipId: { organizationId, userId },
    },
    include: {
      roleSet: true,
    },
  })

  if (!membership || !membership.roleSet) {
    return
  }

  await prisma.roleSet.update({
    where: {
      id: membership.roleSet.id,
    },
    data: {
      adminRole: roleSet.adminRole,
      instructorRole: roleSet.instructorRole,
      plannerRole: roleSet.plannerRole,
      memberRole: roleSet.memberRole,
    },
  })
}
