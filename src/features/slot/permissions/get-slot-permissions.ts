import { hasMembershipRole } from "@/features/membership/utils/has-membership-role"
import { prisma } from "@/lib/prisma"

type GetSlotPermissions = {
  organizationId: string | undefined
  userId: string | undefined
}

export const getSlotPermissions = async ({ organizationId, userId }: GetSlotPermissions) => {
  if (!organizationId || !userId) {
    return {
      canCreateSlot: false,
      canReadSlot: true,
      canUpdateSlot: false,
      canDeleteSlot: false,
    }
  }

  const membership = await prisma.membership.findUnique({
    where: {
      membershipId: {
        organizationId,
        userId,
      },
    },
    include: {
      roleSet: true,
    },
  })

  if (!membership) {
    return {
      canCreateSlot: false,
      canReadSlot: true,
      canUpdateSlot: false,
      canDeleteSlot: false,
    }
  }

  if (!membership.roleSet) {
    return {
      canCreateSlot: false,
      canReadSlot: true,
      canUpdateSlot: false,
      canDeleteSlot: false,
    }
  }

  if (!hasMembershipRole(membership.roleSet, "PLANNER")) {
    return {
      canCreateSlot: false,
      canReadSlot: true,
      canUpdateSlot: false,
      canDeleteSlot: false,
    }
  }
  return {
    canCreateSlot: true,
    canReadSlot: true,
    canUpdateSlot: true,
    canDeleteSlot: true,
  }
}
