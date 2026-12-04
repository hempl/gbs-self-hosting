"use server"

import { getAdminOrRedirect } from "@/features/membership/queries/get-admin-or-redirect"
import { prisma } from "@/lib/prisma"

export type InstructorDTO = {
  id: string
  nickName: string
  longName: string
}

export const getInstructors = async (organizationId: string): Promise<InstructorDTO[]> => {
  await getAdminOrRedirect(organizationId)

  return await prisma.instructor.findMany({
    where: {
      organizationId,
    },
    select: {
      nickName: true,
      longName: true,
      id: true,
    },
  })
}
