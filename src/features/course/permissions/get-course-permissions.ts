import { hasMembershipRole } from "@/features/membership/utils/has-membership-role"
import { prisma } from "@/lib/prisma"

type GetCoursePermissions = {
  organizationId: string | undefined
  userId: string | undefined
}

export const getCoursePermissions = async ({ organizationId, userId }: GetCoursePermissions) => {
  if (!organizationId || !userId) {
    return {
      canCreateCourse: false,
      canReadCourse: false,
      canUpdateCourse: false,
      canDeleteCourse: false,
    }
  }

  const membership = await prisma.membership.findUnique({
    where: {
      membershipId: {
        organizationId,
        userId,
      },
    },
    include: {
      roleSet: true,
    },
  })

  if (!membership) {
    return {
      canCreateCourse: false,
      canReadCourse: false,
      canUpdateCourse: false,
      canDeleteCourse: false,
    }
  }

  if (!membership.roleSet) {
    return {
      canCreateCourse: false,
      canReadCourse: false,
      canUpdateCourse: false,
      canDeleteCourse: false,
    }
  }

  if (!hasMembershipRole(membership.roleSet, "PLANNER")) {
    return {
      canCreateCourse: false,
      canReadCourse: true,
      canUpdateCourse: false,
      canDeleteCourse: false,
    }
  }
  return {
    canCreateCourse: true,
    canReadCourse: true,
    canUpdateCourse: true,
    canDeleteCourse: true,
  }
}
