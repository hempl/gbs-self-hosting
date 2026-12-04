import { LucidePen } from "lucide-react"
import { getTranslations } from "next-intl/server"
import { Placeholder } from "@/components/placeholder"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Link } from "@/i18n/navigation"
import { instructorEditPath } from "@/paths"
import { getInstructors } from "../queries/get-instructors"
import { InstructorDeleteButton } from "./instructor-delete-button"

type InstructorListProps = {
  organizationId: string
}
const InstructorList = async ({ organizationId }: InstructorListProps) => {
  const t = await getTranslations("InstructorList")
  const instructors = await getInstructors(organizationId)

  if (!instructors.length) {
    return <Placeholder label={t("MESSAGE-no-instructors-for-this-organization")} />
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{t("nick-name")}</TableHead>
          <TableHead>{t("long-name")}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {instructors.map((instructor) => {
          const deleteButton = <InstructorDeleteButton id={instructor.id} organizationId={organizationId} />
          const editButton = (
            <Button variant="outline" size="icon">
              <Link href={instructorEditPath(organizationId, instructor.id)}>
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
            <TableRow key={instructor.id}>
              <TableCell>{instructor.nickName}</TableCell>
              <TableCell>{instructor.longName}</TableCell>
              <TableCell className="flex justify-end gap-x-2">{buttons}</TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}

export { InstructorList }
