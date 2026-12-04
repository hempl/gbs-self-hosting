import { Prisma } from "@prisma/client"

export type SlotWithMetadata = Prisma.SlotGetPayload<{
  include: {
    user: {
      select: { username: true }
    }
    course: {
      select: { id: true; title: true; organizationId: true }
    }
    instructor: {
      select: { nickName: true }
    }
    location: {
      select: { shortName: true }
    }
  }
}>
