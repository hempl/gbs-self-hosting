import { getAuth } from "@/features/auth/actions/get-auth"
import { isOwner } from "@/features/auth/utils/is-owner"
import { getActiveOrganization } from "@/features/organization/queries/get-active-organization"
import { prisma } from "@/lib/prisma"
import { getCoursePermissions } from "../permissions/get-course-permissions"
import { ParsedSearchParams } from "../search-params"

export const getCourses = async (byOrganization: boolean, searchParams: ParsedSearchParams) => {
  const { user } = await getAuth()
  const activeOrganization = await getActiveOrganization()
  const where = {
    title: {
      contains: searchParams.search,
      mode: "insensitive" as const,
    },
    ...(byOrganization && activeOrganization
      ? {
          organizationId: activeOrganization.id,
        }
      : {}),
  }

  const skip = searchParams.page * searchParams.size
  const take = searchParams.size

  const [courses, count] = await prisma.$transaction([
    prisma.course.findMany({
      where,
      skip,
      take,
      orderBy: {
        [searchParams.sortKey]: searchParams.sortValue,
      },
      include: {
        user: {
          select: {
            username: true,
          },
        },
      },
    }),
    prisma.course.count({
      where,
    }),
  ])
  const permissions = await getCoursePermissions({
    organizationId: activeOrganization?.id,
    userId: user?.id,
  })

  return {
    list: courses.map((course) => ({
      ...course,
      isOwner: isOwner(user, course),
      permissions: {
        canCreateCourse: permissions.canCreateCourse,
        canReadCourse: permissions.canReadCourse,
        canUpdateCourse: permissions.canUpdateCourse,
        canDeleteCourse: permissions.canDeleteCourse,
      },
    })),
    metadata: {
      count,
      hasNextPage: count > skip + take,
    },
  }
}
