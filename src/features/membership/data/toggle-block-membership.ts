import { prisma } from "@/lib/prisma"

type ToggleBlockMembership = {
  organizationId: string
  userId: string
  currentValue: boolean
}

export const toggleBlockMembership = async ({ organizationId, userId, currentValue }: ToggleBlockMembership) => {
  await prisma.membership.update({
    where: {
      membershipId: {
        userId,
        organizationId,
      },
    },
    data: {
      isBlocked: currentValue === true ? false : true,
    },
  })
}
