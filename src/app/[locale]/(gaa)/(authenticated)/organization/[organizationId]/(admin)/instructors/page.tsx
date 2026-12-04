import { getTranslations } from "next-intl/server"
import { Suspense } from "react"
import { toActionState } from "@/components/form/utils/to-action-state"
import { Heading } from "@/components/heading"
import { Spinner } from "@/components/spinner"
import { InstructorCreateButton } from "@/features/instructor/components/instructor-create-button"
import { InstructorList } from "@/features/instructor/components/instructor-list"
import { getOrganization } from "@/features/organization/queries/get-organization"
import { OrganizationTabs } from "../_navigation/tabs"

type InstructorsPageParams = {
  params: Promise<{
    organizationId: string
  }>
}

const InstructorsPage = async ({ params }: InstructorsPageParams) => {
  const t = await getTranslations("InstructorsPage")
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
        actions={<InstructorCreateButton organizationId={organizationId} />}
      />

      <Suspense fallback={<Spinner />}>
        <InstructorList organizationId={organizationId} />
      </Suspense>
    </div>
  )
}

export default InstructorsPage
