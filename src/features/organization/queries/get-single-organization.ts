import { prisma } from "@/lib/prisma"

export const getSingleOrganization = async () => {
  const organizations = await prisma.organization.findMany()
  if (organizations.length !== 1) {
    return null
  }

  return organizations[0]
}
