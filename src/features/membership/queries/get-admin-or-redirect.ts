import { getLocale } from "next-intl/server"
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect"
import { redirect } from "@/i18n/navigation"
import { signInPath } from "@/paths"
import { hasMembershipRole } from "../utils/has-membership-role"
import { getMembership } from "./get-membership"

export const getAdminOrRedirect = async (organizationId: string) => {
  const auth = await getAuthOrRedirect()

  const membership = await getMembership({
    organizationId,
    userId: auth.user.id,
  })

  if (!membership || !membership.roleSet) {
    return redirect({ href: signInPath(), locale: await getLocale() })
  }

  if (membership && !hasMembershipRole(membership.roleSet, "ADMIN")) {
    return redirect({ href: signInPath(), locale: await getLocale() })
  }

  return { ...auth, membership }
}
