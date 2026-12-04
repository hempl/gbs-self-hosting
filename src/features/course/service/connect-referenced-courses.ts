import { Slot } from "@prisma/client"
import * as courseData from "@/features/course/data"
import { prisma } from "@/lib/prisma"
import { findIdsFromText } from "@/utils/find-ids-from-text"

export const connectReferencedCoursesViaSlot = async (slot: Slot) => {
  const courseId = slot.courseId
  const courseIds = findIdsFromText("courses", slot.content)

  if (!courseIds.length) return

  const slots = await prisma.slot.findMany({
    where: {
      courseId: slot.courseId,
      id: {
        not: slot.id,
      },
    },
  })

  const allOtherContent = slots.map((slot) => slot.content).join(" ")

  const allOtherCourseIds = findIdsFromText("courses", allOtherContent)

  const courseIdsToAdd = courseIds.filter((courseId) => !allOtherCourseIds.includes(courseId))

  await courseData.connectReferencedCourses(courseId, courseIdsToAdd)
}
