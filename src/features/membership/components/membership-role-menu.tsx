"use client"

import { MembershipRole } from "@prisma/client"
import { LucideUserCog } from "lucide-react"
import { useTranslations } from "next-intl"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { toggleMembershipRole } from "@/features/membership/utils/toggle-membership-role"
import { updateMembershipRoles } from "../service/update-membership-role"
import { RoleSetDto } from "../types"

type MembershipRoleMenuProps = {
  userId: string
  organizationId: string
  roleSet: RoleSetDto | null
}

const MembershipRoleMenu = ({ userId, organizationId, roleSet }: MembershipRoleMenuProps) => {
  const t = useTranslations("MembershipRoleMenu")
  const handleUpdateMembershipRole = async (value: string) => {
    if (roleSet) {
      toggleMembershipRole(roleSet, value as MembershipRole)

      const promise = updateMembershipRoles({
        userId,
        organizationId,
        roleSet,
      })

      toast.promise(promise, {
        loading: t("MESSAGE-Updating-roles"),
      })

      const result = await promise

      if (result.status === "ERROR") {
        toast.error(result.message)
      } else {
        toast.success(result.message)
      }
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          <LucideUserCog className="w-4 h-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Roles</DropdownMenuLabel>
        <DropdownMenuSeparator />

        <DropdownMenuCheckboxItem
          checked={roleSet?.adminRole}
          onCheckedChange={(_checked) => {
            handleUpdateMembershipRole("ADMIN")
          }}
        >
          {t("Admin")}
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={roleSet?.instructorRole}
          onCheckedChange={(_checked) => {
            handleUpdateMembershipRole("INSTRUCTOR")
          }}
        >
          {t("Instructor")}
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={roleSet?.plannerRole}
          onCheckedChange={(_checked) => {
            handleUpdateMembershipRole("PLANNER")
          }}
        >
          {t("Planner")}
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem checked={roleSet?.memberRole} disabled>
          {t("Member")}
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export { MembershipRoleMenu }
