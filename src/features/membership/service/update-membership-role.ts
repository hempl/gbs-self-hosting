"use server"

import { revalidatePath } from "next/cache"
import { getTranslations } from "next-intl/server"
import { toActionState } from "@/components/form/utils/to-action-state"
import { membershipsPath } from "@/paths"
import * as membershipData from "../data"
import { getAdminOrRedirect } from "../queries/get-admin-or-redirect"
import { RoleSetDto } from "../types"
import { hasMembershipRole } from "../utils/has-membership-role"

export const updateMembershipRoles = async ({
  userId,
  organizationId,
  roleSet,
}: {
  userId: string
  organizationId: string
  roleSet: RoleSetDto
}) => {
  await getAdminOrRedirect(organizationId)

  const t = await getTranslations("updateMembershipRoles")

  const memberships = await membershipData.getMembershipsOfAllUsers(organizationId)

  // Check if membership exists
  const targetMembership = (memberships ?? []).find((membership) => membership.userId === userId)

  if (!targetMembership) {
    return toActionState("ERROR", t("ERROR-Membership-not-found"))
  }

  // Check if last admin

  const adminMemberships = memberships.filter((membership) => hasMembershipRole(membership.roleSet, "ADMIN"))

  const removesAdmin = !hasMembershipRole(roleSet, "ADMIN") && hasMembershipRole(targetMembership.roleSet, "ADMIN")
  const isLastAdmin = adminMemberships.length <= 1

  if (removesAdmin && isLastAdmin) {
    return toActionState("ERROR", t("ERROR-You-cannot-remove-the-last-admin-role"))
  }

  await membershipData.updateMembershipRoleSet({ organizationId, userId, roleSet })

  revalidatePath(membershipsPath(organizationId))

  return toActionState("SUCCESS", t("SUCCESS-The-role-has-been-updated"))
}
