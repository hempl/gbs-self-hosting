import { getTranslations } from "next-intl/server"
import { Suspense } from "react"
import { toActionState } from "@/components/form/utils/to-action-state"
import { Heading } from "@/components/heading"
import { Spinner } from "@/components/spinner"
import { LocationCreateButton } from "@/features/location/components/location-create-button"
import { LocationList } from "@/features/location/components/location-list"
import { getOrganization } from "@/features/organization/queries/get-organization"
import { OrganizationTabs } from "../_navigation/tabs"

type LocationsPageParams = {
  params: Promise<{
    organizationId: string
  }>
}

const LocationsPage = async ({ params }: LocationsPageParams) => {
  const t = await getTranslations("LocationsPage")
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
        actions={<LocationCreateButton organizationId={organizationId} />}
      />

      <Suspense fallback={<Spinner />}>
        <LocationList organizationId={organizationId} />
      </Suspense>
    </div>
  )
}

export default LocationsPage
