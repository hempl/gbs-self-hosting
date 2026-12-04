import { getLocale } from "next-intl/server"
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect"
import { hasMembershipRole } from "@/features/membership/utils/has-membership-role"
import { redirect } from "@/i18n/navigation"
import { prisma } from "@/lib/prisma"
import { slotsPath } from "@/paths"

export const getPlannerOrRedirect = async () => {
  const auth = await getAuthOrRedirect()

  const activeMembership = await prisma.membership.findFirst({
    where: {
      userId: auth.user.id,
      isActive: true,
    },
    include: { roleSet: true },
  })

  if (!activeMembership || !activeMembership.roleSet) {
    return redirect({ href: slotsPath(), locale: await getLocale() })
  }

  if (!hasMembershipRole(activeMembership.roleSet, "PLANNER")) {
    return redirect({ href: slotsPath(), locale: await getLocale() })
  }
  return { ...auth, activeMembership }
}
