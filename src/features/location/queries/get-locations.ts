"use server"

import { getAdminOrRedirect } from "@/features/membership/queries/get-admin-or-redirect"
import { prisma } from "@/lib/prisma"

export type LocationDTO = {
  shortName: string
  address: string
  room: string
  id: string
}

export const getLocations = async (organizationId: string) => {
  await getAdminOrRedirect(organizationId)

  return await prisma.location.findMany({
    where: {
      organizationId,
    },
    select: {
      shortName: true,
      address: true,
      room: true,
      id: true,
    },
  })
}
