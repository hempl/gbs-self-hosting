import { prisma } from "@/lib/prisma"

export const getLocation = async (locationId: string) => {
  const location = await prisma.location.findUnique({
    where: {
      id: locationId,
    },
  })

  if (!location) {
    return null
  }

  return location
}
