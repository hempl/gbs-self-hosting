import { format } from "date-fns"
import { LucideTrash } from "lucide-react"
import { getTranslations } from "next-intl/server"
import { Placeholder } from "@/components/placeholder"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { getCredentials } from "../queries/get-credentials"

type CredentialListProps = {
  organizationId: string
}
const CredentialList = async ({ organizationId }: CredentialListProps) => {
  const t = await getTranslations("CredentialList")
  const credentials = await getCredentials(organizationId)

  if (!credentials.length) {
    return <Placeholder label={t("MESSAGE-no-credentials-for-this-organization")} />
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{t("name")}</TableHead>
          <TableHead>{t("created-at")}</TableHead>
          <TableHead>{t("last-used")}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {credentials.map((credential) => {
          const deleteButton = (
            <Button variant="destructive" size="icon">
              <LucideTrash className="w-4 h-4" />
            </Button>
          )

          const buttons = <>{deleteButton}</>
          return (
            <TableRow key={credential.id}>
              <TableCell>{credential.name}</TableCell>
              <TableCell>{format(credential.createdAt, "yyyy-MM-dd, HH:mm")}</TableCell>
              <TableCell>{format(credential.createdAt, "yyyy-MM-dd, HH:mm")}</TableCell>
              <TableCell className="flex justify-end gap-x-2">{buttons}</TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}

export { CredentialList }
