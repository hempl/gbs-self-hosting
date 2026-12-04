"use server"

import { getLocale } from "next-intl/server"
import z from "zod"
import { setCookieByKey } from "@/actions/cookies"
import { ActionState, fromErrorToActionState } from "@/components/form/utils/to-action-state"
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect"
import { redirect } from "@/i18n/navigation"
import { prisma } from "@/lib/prisma"
import { slotsPath } from "@/paths"

const createOrganizationSchema = z.object({
  name: z.string().min(1).max(191),
})

export const createOrganization = async (_actionState: ActionState, formData: FormData) => {
  const { user } = await getAuthOrRedirect({
    checkOrganization: false,
    checkActiveOrganization: false,
  })

  try {
    const data = createOrganizationSchema.parse({
      name: formData.get("name"),
    })

    await prisma.$transaction(async (tx) => {
      const organization = await tx.organization.create({
        data: {
          ...data,
          memberships: {
            create: {
              userId: user.id,
              isActive: true,
              roleSet: {
                create: {
                  adminRole: true,
                  memberRole: true,
                },
              },
            },
          },
        },
      })

      await tx.membership.updateMany({
        where: {
          userId: user.id,
          organizationId: {
            not: organization.id,
          },
        },
        data: {
          isActive: false,
        },
      })
    })
  } catch (error) {
    return fromErrorToActionState(error)
  }

  await setCookieByKey("toast", "Organization created")
  return redirect({ href: slotsPath(), locale: await getLocale() })
}
