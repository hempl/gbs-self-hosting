import { User } from "@prisma/client"

export type UserWithMetadata = User & {
  isOwner: boolean
  permissions: {
    canCreateCourse: boolean
    canReadCourse: boolean
    canUpdateCourse: boolean
    canDeleteCourse: boolean
  }
}
