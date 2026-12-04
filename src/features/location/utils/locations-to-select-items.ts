import { SelectItem } from "@/components/select-input"
import { LocationDTO } from "../queries/get-locations"

export const locationsToSelectItems = (locations: LocationDTO[]): SelectItem[] => {
  return locations.map((location) => {
    return { value: location.id, label: location.shortName }
  })
}
