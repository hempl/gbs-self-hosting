import { prisma } from "@/lib/prisma"

export const countOrganizations = async () => {
  return await prisma.organization.count({})
}
