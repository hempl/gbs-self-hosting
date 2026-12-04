import { getTranslations } from "next-intl/server"
import { Suspense } from "react"
import { CardCompact } from "@/components/card-compact"
import { toActionState } from "@/components/form/utils/to-action-state"
import { Heading } from "@/components/heading"
import { Spinner } from "@/components/spinner"
import { LocationEditForm } from "@/features/location/components/location-edit-form"
import { getLocation } from "@/features/location/queries/get-location"

type LocationEditPageParams = {
  params: Promise<{
    organizationId: string
    locationId: string
  }>
}

const LocationEditPage = async ({ params }: LocationEditPageParams) => {
  const t = await getTranslations("LocationEditPage")
  const { organizationId, locationId } = await params
  const location = await getLocation(locationId)

  if (!location) {
    toActionState("ERROR", t("ERROR-location-not-found"))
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
            content={<LocationEditForm organizationId={organizationId} location={location} />}
          />
        </div>
      </Suspense>
    </div>
  )
}

export default LocationEditPage
