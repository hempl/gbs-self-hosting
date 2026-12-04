import { format } from "date-fns"
import { LucideBan, LucideCheck } from "lucide-react"
import { getTranslations } from "next-intl/server"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { isSingleOrganizationMode } from "@/features/configuration/queries/is-single-organization-mode"
import { membershipRoleSetToString } from "@/features/membership/utils/membership-role-set-to-string"
import * as membershipService from "../service"
import { IsBlockedToggleDropdown } from "./is-blocked-toggle-dropdown"
import { MembershipDeleteButton } from "./membership-delete-button"
import { MembershipRoleMenu } from "./membership-role-menu"

type MembershipListProps = {
  organizationId: string
  currentUserId: string
}
const MembershipList = async ({ organizationId, currentUserId }: MembershipListProps) => {
  const t = await getTranslations("MembershipList")
  const memberships = await membershipService.getMemberships(organizationId)

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{t("user-name")}</TableHead>
          <TableHead>{t("email")}</TableHead>
          <TableHead>{t("joined-at")}</TableHead>
          <TableHead>{t("verified-email")}</TableHead>
          <TableHead>{t("is-blocked")}</TableHead>
          <TableHead>{t("roles")}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {memberships.map((membership) => {
          const membershipRoleMenu = (
            <MembershipRoleMenu
              userId={membership.userId}
              organizationId={membership.organizationId}
              roleSet={membership.roleSet}
            />
          )

          const deleteButton = (
            <MembershipDeleteButton organizationId={membership.organizationId} userId={membership.userId} />
          )

          const buttons = (
            <>
              {membershipRoleMenu}
              {isSingleOrganizationMode() ? null : deleteButton}
            </>
          )
          return (
            <TableRow key={membership.userId}>
              {membership.userId === currentUserId ? (
                <TableCell className="text-muted-foreground text-xs">{`${membership.user.username} (you)`}</TableCell>
              ) : (
                <TableCell>{membership.user.username}</TableCell>
              )}
              <TableCell>{membership.user.email}</TableCell>
              <TableCell>{format(membership.joinedAt, "yyyy-MM-dd, HH:mm")}</TableCell>
              <TableCell>{membership.user.emailVerified ? <LucideCheck /> : <LucideBan />}</TableCell>
              <TableCell>
                <IsBlockedToggleDropdown
                  userId={membership.userId}
                  organizationId={membership.organizationId}
                  isBlockedValue={membership.isBlocked}
                />
              </TableCell>
              <TableCell>{membershipRoleSetToString(membership.roleSet)}</TableCell>
              <TableCell className="flex justify-end gap-x-2">{buttons}</TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}

export { MembershipList }
