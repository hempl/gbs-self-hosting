import { getTranslations } from "next-intl/server"
import { Suspense } from "react"
import { toActionState } from "@/components/form/utils/to-action-state"
import { Heading } from "@/components/heading"
import { Spinner } from "@/components/spinner"
import { CredentialCreateButton } from "@/features/credential/components/credential-create-button"
import { CredentialList } from "@/features/credential/components/credential-list"
import { getOrganization } from "@/features/organization/queries/get-organization"
import { OrganizationTabs } from "../_navigation/tabs"

type CredentialsPageParams = {
  params: Promise<{
    organizationId: string
  }>
}

const CredentialsPage = async ({ params }: CredentialsPageParams) => {
  const t = await getTranslations("CredentialsPage")
  const { organizationId } = await params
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
        actions={<CredentialCreateButton organizationId={organizationId} />}
      />

      <Suspense fallback={<Spinner />}>
        <CredentialList organizationId={organizationId} />
      </Suspense>
    </div>
  )
}

export default CredentialsPage
