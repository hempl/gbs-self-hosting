import { getInstructors } from "@/features/instructor/queries/get-instructors"
import { getActiveOrganization } from "@/features/organization/queries/get-active-organization"

export const getInstructorNickNames = async () => {
  const organizationId = (await getActiveOrganization())?.id

  let instructorNickNames: string[] = []
  if (!organizationId) {
    return instructorNickNames
  }
  const instructors = await getInstructors(organizationId)
  instructorNickNames = instructors.map((instructor) => instructor.nickName)
  return instructorNickNames
}
