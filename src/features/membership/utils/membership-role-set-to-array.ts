import { MembershipRole } from "@prisma/client"
import { RoleSetDto } from "../types"

export const membershipRoleSetToArray = (roleSet: RoleSetDto): MembershipRole[] => {
  const membershipRoles: MembershipRole[] = []
  if (!roleSet) return []
  if (roleSet.adminRole) membershipRoles.push("ADMIN")
  if (roleSet.instructorRole) membershipRoles.push("INSTRUCTOR")
  if (roleSet.memberRole) membershipRoles.push("MEMBER")
  if (roleSet.plannerRole) membershipRoles.push("PLANNER")
  return membershipRoles
}
