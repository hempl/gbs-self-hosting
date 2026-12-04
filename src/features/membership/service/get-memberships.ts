"use server"

import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect"
import * as membershipData from "@/features/membership/data"

export const getMemberships = async (organizationId: string) => {
  await getAuthOrRedirect()
  return await membershipData.getMembershipsOfAllUsers(organizationId)
}
