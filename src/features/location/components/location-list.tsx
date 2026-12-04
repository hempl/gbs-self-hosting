import { LucidePen } from "lucide-react"
import { getTranslations } from "next-intl/server"
import { Placeholder } from "@/components/placeholder"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Link } from "@/i18n/navigation"
import { locationEditPath } from "@/paths"
import { getLocations } from "../queries/get-locations"
import { LocationDeleteButton } from "./location-delete-button"

type LocationListProps = {
  organizationId: string
}
const LocationList = async ({ organizationId }: LocationListProps) => {
  const t = await getTranslations("LocationList")
  const locations = await getLocations(organizationId)

  if (!locations.length) {
    return <Placeholder label={t("MESSAGE-no-locations-for-this-organization")} />
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{t("shortName")}</TableHead>
          <TableHead>{t("address")}</TableHead>
          <TableHead>{t("room")}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {locations.map((location) => {
          const deleteButton = <LocationDeleteButton id={location.id} organizationId={organizationId} />
          const editButton = (
            <Button variant="outline" size="icon">
              <Link href={locationEditPath(organizationId, location.id)}>
                <LucidePen className="w-4 h-4" />
              </Link>
            </Button>
          )

          const buttons = (
            <>
              {editButton}
              {deleteButton}
            </>
          )
          return (
            <TableRow key={location.id}>
              <TableCell>{location.shortName}</TableCell>
              <TableCell>{location.address}</TableCell>
              <TableCell>{location.room}</TableCell>
              <TableCell className="flex justify-end gap-x-2">{buttons}</TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}

export { LocationList }
