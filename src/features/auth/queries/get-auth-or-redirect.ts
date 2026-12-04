"use server"

import { getLocale } from "next-intl/server"
import { isSingleOrganizationMode } from "@/features/configuration/queries/is-single-organization-mode"
import { countOrganizations } from "@/features/organization/queries/count-organizations"
import { getOrganizationsByUser } from "@/features/organization/queries/get-organizations-by-user"
import { getSingleOrganization } from "@/features/organization/queries/get-single-organization"
import { redirect } from "@/i18n/navigation"
import { prisma } from "@/lib/prisma"
import { emailVerificationPath, onboardingPath, selectActiveOrganizationPath, signInPath } from "@/paths"
import { getAuth } from "../actions/get-auth"

type GetAuthOrRedirectOptions = {
  checkEmailVerified?: boolean
  checkOrganization?: boolean
  checkActiveOrganization?: boolean
  slotId?: string
}

export const getAuthOrRedirect = async (options?: GetAuthOrRedirectOptions) => {
  const { checkEmailVerified = true, checkOrganization = true, checkActiveOrganization = true } = options ?? {}

  const auth = await getAuth()

  if (!auth.user) {
    return redirect({ href: signInPath(options?.slotId), locale: await getLocale() })
  }

  if (checkEmailVerified && !auth.user?.emailVerified) {
    return redirect({ href: emailVerificationPath(options?.slotId), locale: await getLocale() })
  }

  let activeOrganization

  if (checkOrganization || checkActiveOrganization) {
    const numberOfOrganizations = await countOrganizations()
    const organizations = await getOrganizationsByUser()

    if (!isSingleOrganizationMode()) {
      if (checkOrganization && !organizations.length) {
        return redirect({ href: onboardingPath(), locale: await getLocale() })
      }
    }
    // automated membership and membership.isActive = true if single org mode
    if (isSingleOrganizationMode() && numberOfOrganizations === 1 && auth.user) {
      if (organizations[0] && !organizations[0].membershipByUser.isActive) {
        await prisma.membership.update({
          where: {
            membershipId: {
              userId: auth.user.id,
              organizationId: organizations[0].id,
            },
          },
          data: {
            isActive: true,
          },
        })
      }
      if (!organizations[0]) {
        const singleOrganization = await getSingleOrganization()
        if (singleOrganization)
          await prisma.membership.create({
            data: {
              userId: auth.user.id,
              organizationId: singleOrganization.id,
              isActive: true,
              roleSet: {
                create: {},
              },
            },
          })
      }
    }

    activeOrganization = organizations.find((organization) => {
      return organization.membershipByUser.isActive
    })

    const hasActive = !!activeOrganization

    if (checkActiveOrganization && !hasActive) {
      return redirect({ href: selectActiveOrganizationPath(options?.slotId), locale: await getLocale() })
    }
  }

  return { ...auth, activeOrganization }
}
