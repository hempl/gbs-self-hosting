import { prisma } from "@/lib/prisma"

export const getAllOrganizations = async () => {
  const organizations = await prisma.organization.findMany()
  return organizations
}
