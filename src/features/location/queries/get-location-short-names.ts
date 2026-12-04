import { getLocations } from "@/features/location/queries/get-locations"
import { getActiveOrganization } from "@/features/organization/queries/get-active-organization"

export const getLocationShortNames = async () => {
  const organizationId = (await getActiveOrganization())?.id

  let locationShortNames: string[] = []
  if (!organizationId) {
    return locationShortNames
  }
  const locations = await getLocations(organizationId)
  locationShortNames = locations.map((location) => location.shortName)
  return locationShortNames
}
