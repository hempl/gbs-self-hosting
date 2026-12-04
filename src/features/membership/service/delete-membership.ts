"use server"

import { getTranslations } from "next-intl/server"
import { toActionState } from "@/components/form/utils/to-action-state"
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect"
import * as membershipData from "@/features/membership/data"
import { hasMembershipRole } from "../utils/has-membership-role"
export const deleteMembership = async ({ userId, organizationId }: { userId: string; organizationId: string }) => {
  const { user } = await getAuthOrRedirect()

  const t = await getTranslations("deleteMembership")

  const memberships = await membershipData.getMembershipsOfAllUsers(organizationId)

  // Check if it's the last membership

  const isLastMembership = (memberships ?? []).length <= 1

  if (isLastMembership) {
    return toActionState("ERROR", t("ERROR-You-cannot-delete-the-last-membership"))
  }

  // Check if membership of current user exists

  const targetMembership = (memberships ?? []).find((membership) => membership.userId === userId)

  if (!targetMembership) {
    return toActionState("ERROR", t("ERROR-Membership-not-found"))
  }

  // Check if user is deleting last admin
  const adminMemberships = (memberships ?? []).filter((membership) => hasMembershipRole(membership.roleSet, "ADMIN"))

  const removesAdmin = hasMembershipRole(targetMembership.roleSet, "ADMIN")
  const lastAdmin = adminMemberships.length <= 1

  if (removesAdmin && lastAdmin) {
    return toActionState("ERROR", t("ERROR-You-cannot-delete-the-last-admin"))
  }

  // Check if user is authorized
  const myMembership = (memberships ?? []).find((membership) => membership.userId === user?.id)

  const isAdmin = hasMembershipRole(myMembership?.roleSet || null, "ADMIN")
  const isMyself = userId === user.id

  if (!isAdmin && !isMyself) {
    return toActionState("ERROR", t("ERROR-You-can-only-delete-memberships-as-an-admin"))
  }

  await membershipData.deleteMembership({ userId, organizationId })

  return toActionState(
    "SUCCESS",
    isMyself ? t("SUCCESS-You-have-left-the-organization") : t("SUCCESS-Membership-deleted"),
  )
}
