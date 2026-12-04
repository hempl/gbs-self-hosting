import { User } from "@prisma/client"
import { prisma } from "@/lib/prisma"

export const getActiveOrganizationByUser = async (user: User) => {
  if (!user) {
    return null
  }

  const activeOrganization = await prisma.organization.findFirst({
    where: {
      memberships: {
        some: {
          userId: user.id,
          isActive: true,
        },
      },
    },
  })

  return activeOrganization
}
