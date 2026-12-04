import { MembershipRole } from "@prisma/client"
import { RoleSetDto } from "@/features/membership/types"

export const toggleMembershipRole = (roleSet: RoleSetDto, role: MembershipRole) => {
  switch (role) {
    case "ADMIN": {
      roleSet.adminRole = !roleSet.adminRole
      return roleSet
    }
    case "INSTRUCTOR": {
      roleSet.instructorRole = !roleSet.instructorRole
      return roleSet
    }
    case "PLANNER": {
      roleSet.plannerRole = !roleSet.plannerRole
      return roleSet
    }
    default: {
      return roleSet
    }
  }
}
