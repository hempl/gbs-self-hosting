// import { format } from "date-fns"
import { LucideArrowLeftRight, LucideArrowUpRightFromSquare, LucidePen } from "lucide-react"
import Link from "next/link"
import { getTranslations } from "next-intl/server"
import { SubmitButton } from "@/components/form/submit-button"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { isSingleOrganizationMode } from "@/features/configuration/queries/is-single-organization-mode"
import { MembershipDeleteButton } from "@/features/membership/components/membership-delete-button"
import { hasMembershipRole } from "@/features/membership/utils/has-membership-role"
// import { membershipRoleSetToString } from "@/features/membership/utils/membership-role-set-to-string"
import { membershipsPath, organizationEditPath } from "@/paths"
import { getOrganizationsByUser } from "../queries/get-organizations-by-user"
import { OrganizationDeleteButton } from "./organization-delete-button"
import { OrganizationSwitchButton } from "./organization-switch-button"

type OrganizationListProps = {
  limitedAccess?: boolean
}
const OrganizationList = async ({ limitedAccess }: OrganizationListProps) => {
  const t = await getTranslations("OrganizationList")
  const organizations = await getOrganizationsByUser()
  const hasActive = organizations.some((organization) => {
    return organization.membershipByUser.isActive
  })
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{t("name")}</TableHead>
          {/* <TableHead>{t("joined-at")}</TableHead> */}
          <TableHead>{t("members")}</TableHead>
          {/* <TableHead>{t("my-roles")}</TableHead> */}
        </TableRow>
      </TableHeader>
      <TableBody>
        {organizations.map((organization) => {
          const isActive = organization.membershipByUser.isActive
          const isAdmin = hasMembershipRole(organization.membershipByUser.roleSet, "ADMIN")

          const switchButton = (
            <OrganizationSwitchButton
              organizationId={organization.id}
              trigger={
                <SubmitButton
                  icon={<LucideArrowLeftRight />}
                  label={!hasActive ? "Activate" : isActive ? "Active" : "Switch"}
                  variant={!hasActive ? "secondary" : isActive ? "default" : "outline"}
                />
              }
            />
          )
          const detailButton = (
            <Button variant="outline" size="icon" asChild>
              <Link href={membershipsPath(organization.id)}>
                <LucideArrowUpRightFromSquare className="w-4 h-4" />
              </Link>
            </Button>
          )
          const editButton = (
            <Button variant="outline" size="icon">
              <Link href={organizationEditPath(organization.id)}>
                <LucidePen className="w-4 h-4" />
              </Link>
            </Button>
          )

          const leaveButton = (
            <MembershipDeleteButton organizationId={organization.id} userId={organization.membershipByUser.userId} />
          )

          const deleteButton = <OrganizationDeleteButton organizationId={organization.id} />

          const placeholderButton = <Button size="icon" disabled className="disabled:opacity-0" />

          const buttons = (
            <>
              {isSingleOrganizationMode() ? null : switchButton}
              {limitedAccess ? null : isAdmin ? detailButton : placeholderButton}
              {limitedAccess ? null : isAdmin ? editButton : placeholderButton}
              {limitedAccess ? null : isSingleOrganizationMode() ? null : isAdmin ? leaveButton : placeholderButton}
              {limitedAccess ? null : isSingleOrganizationMode() ? null : isAdmin ? deleteButton : placeholderButton}
            </>
          )
          return (
            <TableRow key={organization.id}>
              <TableCell>{organization.name}</TableCell>
              {/* <TableCell>{format(organization.membershipByUser.joinedAt, "yyyy-MM-dd, HH:mm")}</TableCell> */}
              <TableCell>{organization._count.memberships}</TableCell>
              {/* <TableCell>{membershipRoleSetToString(organization.membershipByUser.roleSet)}</TableCell> */}
              <TableCell className="flex justify-end gap-x-2">{buttons}</TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}

export { OrganizationList }
