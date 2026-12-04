import { getTranslations } from "next-intl/server"
import { Suspense } from "react"
import { toActionState } from "@/components/form/utils/to-action-state"
import { Heading } from "@/components/heading"
import { Spinner } from "@/components/spinner"
import { getAuth } from "@/features/auth/actions/get-auth"
import { isSingleOrganizationMode } from "@/features/configuration/queries/is-single-organization-mode"
import { InvitationCreateButton } from "@/features/invitation/components/invitation-create-button"
import { MembershipList } from "@/features/membership/components/membership-list"
import { getOrganization } from "@/features/organization/queries/get-organization"
import { OrganizationTabs } from "../_navigation/tabs"

type MembershipsPageParams = {
  params: Promise<{
    organizationId: string
  }>
}

const MembershipsPage = async ({ params }: MembershipsPageParams) => {
  const t = await getTranslations("MembershipsPage")
  const { organizationId } = await params
  const { user } = await getAuth()
  const organization = await getOrganization(organizationId)

  if (!organization) {
    toActionState("ERROR", t("ERROR-organization-not-found"))
    return <></>
  }

  return (
    <div className="flex1 flex flex-col gap-y-8">
      <Heading
        title={t("title")}
        description={t("description")}
        tabs={<OrganizationTabs />}
        actions={isSingleOrganizationMode() ? null : <InvitationCreateButton organizationId={organizationId} />}
      />

      <Suspense fallback={<Spinner />}>
        <MembershipList organizationId={organizationId} currentUserId={user ? user.id : ""} />
      </Suspense>
    </div>
  )
}

export default MembershipsPage
