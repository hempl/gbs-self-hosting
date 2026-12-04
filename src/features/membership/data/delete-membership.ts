import { prisma } from "@/lib/prisma"

type DeleteMembership = {
  organizationId: string
  userId: string
}

export const deleteMembership = async ({ organizationId, userId }: DeleteMembership) => {
  const membershipWithRoleSetId = await prisma.membership.findUnique({
    where: {
      membershipId: { organizationId, userId },
    },
    include: {
      roleSet: {
        select: {
          id: true,
        },
      },
    },
  })

  if (membershipWithRoleSetId && membershipWithRoleSetId.roleSet) {
    await prisma.roleSet.delete({
      where: {
        id: membershipWithRoleSetId.roleSet.id,
      },
    })
  }

  await prisma.membership.delete({
    where: {
      membershipId: {
        userId,
        organizationId,
      },
    },
  })
}
