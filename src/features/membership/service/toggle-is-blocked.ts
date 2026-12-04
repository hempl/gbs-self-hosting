"use server"

import { revalidatePath } from "next/cache"
import { getTranslations } from "next-intl/server"
import { toActionState } from "@/components/form/utils/to-action-state"
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect"
import { membershipsPath } from "@/paths"
import * as membershipData from "../data"
import { hasMembershipRole } from "../utils/has-membership-role"

export const toggleIsBlocked = async ({ userId, organizationId }: { userId: string; organizationId: string }) => {
  const { user } = await getAuthOrRedirect()

  const t = await getTranslations("toggleIsBlocked")

  const memberships = await membershipData.getMembershipsOfAllUsers(organizationId)

  // Check if it's the last membership

  const isLastMembership = (memberships ?? []).length <= 1

  if (isLastMembership) {
    return toActionState("ERROR", t("ERROR-You-cannot-block-the-last-membership"))
  }

  // Check if membership of current user exists

  const targetMembership = (memberships ?? []).find((membership) => membership.userId === userId)

  if (!targetMembership) {
    return toActionState("ERROR", t("ERROR-Membership-not-found"))
  }

  // Check if user is blocking last admin
  const adminMemberships = (memberships ?? []).filter((membership) => hasMembershipRole(membership.roleSet, "ADMIN"))

  const blocksAdmin = hasMembershipRole(targetMembership.roleSet, "ADMIN")
  const lastAdmin = adminMemberships.length <= 1

  if (blocksAdmin && lastAdmin && !targetMembership.isBlocked) {
    return toActionState("ERROR", t("ERROR-You-cannot-block-the-last-admin"))
  }

  // Check if user is authorized
  const myMembership = (memberships ?? []).find((membership) => membership.userId === user.id)

  const isAdmin = hasMembershipRole(myMembership?.roleSet || null, "ADMIN")
  const isMyself = userId === user.id

  if (!isAdmin) {
    return toActionState("ERROR", t("ERROR-You-can-toggle-blocking-of-memberships-as-an-admin"))
  }
  if (isMyself && !targetMembership.isBlocked) {
    return toActionState("ERROR", t("ERROR-You-cannot-block-your-own-membership"))
  }

  await membershipData.toggleBlockMembership({ organizationId, userId, currentValue: targetMembership.isBlocked })

  revalidatePath(membershipsPath(organizationId))
  return toActionState("SUCCESS", t("SUCCESS-Membership-blocking-updated"))
}
