import { getTranslations } from "next-intl/server"
import { Suspense } from "react"
import { toActionState } from "@/components/form/utils/to-action-state"
import { Heading } from "@/components/heading"
import { Spinner } from "@/components/spinner"
import { InvitationCreateButton } from "@/features/invitation/components/invitation-create-button"
import { InvitationList } from "@/features/invitation/components/invitation-list"
import { getOrganization } from "@/features/organization/queries/get-organization"
import { OrganizationTabs } from "../_navigation/tabs"

type InvitationsPageParams = {
  params: Promise<{
    organizationId: string
  }>
}

const InvitationsPage = async ({ params }: InvitationsPageParams) => {
  const t = await getTranslations("OrganizationEditPage")
  const { organizationId } = await params
  const organization = await getOrganization(organizationId)

  if (!organization) {
    toActionState("ERROR", "Organization not found")
    return <></>
  }

  return (
    <div className="flex1 flex flex-col gap-y-8">
      <Heading
        title={t("title")}
        description={t("description")}
        tabs={<OrganizationTabs />}
        actions={<InvitationCreateButton organizationId={organizationId} />}
      />

      <Suspense fallback={<Spinner />}>
        <InvitationList organizationId={organizationId} />
      </Suspense>
    </div>
  )
}

export default InvitationsPage
