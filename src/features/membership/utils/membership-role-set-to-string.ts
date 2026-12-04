import { RoleSetDto } from "@/features/membership/types"

export const membershipRoleSetToString = (roleSet: RoleSetDto | null) => {
  return roleSet
    ? `${roleSet?.adminRole ? "Admin, " : ""}${roleSet?.instructorRole ? "Instructor, " : ""}${roleSet?.plannerRole ? "Planner, " : ""}${roleSet?.memberRole ? "Member" : ""}`
    : "no roleset"
}
