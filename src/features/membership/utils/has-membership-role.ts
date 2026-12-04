import { MembershipRole } from "@prisma/client"
import { RoleSetDto } from "../types"

export const hasMembershipRole = (membershipRoleSet: RoleSetDto | undefined | null, role: MembershipRole) => {
  if (!membershipRoleSet) {
    return false
  }
  switch (role) {
    case "ADMIN":
      return membershipRoleSet.adminRole
    case "MEMBER":
      return membershipRoleSet.memberRole
    case "INSTRUCTOR":
      return membershipRoleSet.instructorRole
    case "PLANNER":
      return membershipRoleSet.plannerRole
    default:
      return false
  }
}
