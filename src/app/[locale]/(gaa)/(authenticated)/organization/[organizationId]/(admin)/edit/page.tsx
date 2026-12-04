import { getTranslations } from "next-intl/server"
import { Suspense } from "react"
import { CardCompact } from "@/components/card-compact"
import { toActionState } from "@/components/form/utils/to-action-state"
import { Heading } from "@/components/heading"
import { Spinner } from "@/components/spinner"
import { OrganizationEditForm } from "@/features/organization/components/organization-edit-form"
import { getOrganization } from "@/features/organization/queries/get-organization"

type OrganizationEditPageParams = {
  params: Promise<{
    organizationId: string
  }>
}

const OrganizationEditPage = async ({ params }: OrganizationEditPageParams) => {
  const t = await getTranslations("OrganizationEditPage")
  const { organizationId } = await params
  const organization = await getOrganization(organizationId)

  if (!organization) {
    toActionState("ERROR", t("ERROR-organization-not-found"))
    return <></>
  }

  return (
    <div className="flex1 flex flex-col gap-y-8">
      <Heading title={t("title")} description={t("description")} />

      <Suspense fallback={<Spinner />}>
        <div className="flex1 flex flex-col justify-center items-center">
          <CardCompact
            title={t("card-title")}
            description={t("card-description")}
            className="w-full max-w-105 animate-fade-from-top"
            content={<OrganizationEditForm organization={organization} />}
          />
        </div>
      </Suspense>
    </div>
  )
}

export default OrganizationEditPage
