"use server"

import { getAuth } from "@/features/auth/actions/get-auth"
import { getActiveOrganization } from "@/features/organization/queries/get-active-organization"
import { getSlotPermissions } from "@/features/slot/permissions/get-slot-permissions"
import { ParsedSearchParams } from "@/features/slot/search-params"
import { prisma } from "@/lib/prisma"

type GetCourseSlotsOptions = {
  showActiveSlots?: boolean
  showSlotsFromPast?: boolean
}
export const getSlots = async (courseId: string, searchParams: ParsedSearchParams, options?: GetCourseSlotsOptions) => {
  const { showActiveSlots = true, showSlotsFromPast = false } = options ?? {}
  const { user } = await getAuth()
  const activeOrganization = await getActiveOrganization()

  const skip = searchParams.page * searchParams.size
  const take = searchParams.size

  let fromDate, toDate: Date
  if (showSlotsFromPast === true) {
    fromDate = new Date(1, 1, 1970)
    toDate = new Date(1, 1, 2099)
  } else {
    fromDate = new Date(searchParams.fromDate)
    toDate = new Date(searchParams.toDate)
  }

  const [slots, count] = await prisma.$transaction([
    prisma.slot.findMany({
      where: {
        ...(showActiveSlots ? { status: "ACTIVE" } : {}),
        courseId,
        content: {
          contains: searchParams.search,
          mode: "insensitive" as const,
        },
        ...(activeOrganization
          ? {
              course: { organizationId: activeOrganization?.id },
            }
          : {}),
        occurDate: {
          gt: fromDate,
          lt: toDate,
        },
      },
      skip,
      take,
      orderBy: {
        [searchParams.sortKey]: searchParams.sortValue,
      },
      include: {
        user: {
          select: { username: true },
        },
        course: {
          select: { id: true, title: true, organizationId: true },
        },
        instructor: {
          select: { nickName: true },
        },
        location: {
          select: { shortName: true },
        },
      },
    }),
    prisma.slot.count({
      where: {
        ...(showActiveSlots ? { status: "ACTIVE" } : {}),
        courseId,
        content: {
          contains: searchParams.search,
          mode: "insensitive" as const,
        },
        ...(activeOrganization
          ? {
              course: { organizationId: activeOrganization?.id },
            }
          : {}),
        occurDate: {
          gt: fromDate,
          lt: toDate,
        },
      },
    }),
  ])

  const permissions = await getSlotPermissions({
    organizationId: activeOrganization?.id,
    userId: user?.id,
  })

  return {
    list: slots.map((slot) => ({
      ...slot,
      permissions: {
        canCreateSlot: permissions.canCreateSlot,
        canReadSlot: permissions.canReadSlot,
        canUpdateSlot: permissions.canUpdateSlot,
        canDeleteSlot: permissions.canDeleteSlot,
      },
    })),
    metadata: {
      count,
      hasNextPage: count > skip + take,
    },
  }
}
