"use server"

import { Organization } from "@prisma/client"
import { getLocale } from "next-intl/server"
import z from "zod"
import { setCookieByKey } from "@/actions/cookies"
import { ActionState, fromErrorToActionState } from "@/components/form/utils/to-action-state"
import { getAdminOrRedirect } from "@/features/membership/queries/get-admin-or-redirect"
import { redirect } from "@/i18n/navigation"
import { prisma } from "@/lib/prisma"
import { organizationsPath } from "@/paths"

const updateOrganizationSchema = z.object({
  name: z.string().min(1).max(191),
})

export const updateOrganization = async (organization: Organization, _actionState: ActionState, formData: FormData) => {
  await getAdminOrRedirect(organization.id)

  try {
    const data = updateOrganizationSchema.parse({
      name: formData.get("name"),
    })

    await prisma.organization.update({
      where: { id: organization.id },
      data: { name: data.name },
    })
  } catch (error) {
    return fromErrorToActionState(error)
  }

  await setCookieByKey("toast", "Organization updated")
  return redirect({ href: organizationsPath(), locale: await getLocale() })
}
