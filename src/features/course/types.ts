import { Prisma } from "@prisma/client"

export type CourseWithMetadata = Prisma.CourseGetPayload<{
  include: {
    user: {
      select: { username: true }
    }
  }
}> & {
  isOwner: boolean
  permissions: {
    canCreateCourse: boolean
    canReadCourse: boolean
    canUpdateCourse: boolean
    canDeleteCourse: boolean
  }
}
