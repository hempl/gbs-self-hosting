import { getActiveOrganization } from "@/features/organization/queries/get-active-organization"
import { prisma } from "@/lib/prisma"

export const getAllCoursesWithActiveSlots = async (byOrganization: boolean) => {
  const activeOrganization = await getActiveOrganization()
  const where = {
    ...(byOrganization && activeOrganization
      ? {
          organizationId: activeOrganization.id,
        }
      : {}),
  }

  const courses = await prisma.course.findMany({
    where,
    include: { slots: true },
  })

  const now = new Date()
  const coursesWithActiveSlots = courses.filter(
    (course) =>
      course.slots.length > 0 &&
      course.status === "ACTIVE" &&
      course.slots.filter((slot) => slot.status === "ACTIVE" && (slot.occurDate ? slot.occurDate > now : false))
        .length > 0,
  )

  return coursesWithActiveSlots
}
