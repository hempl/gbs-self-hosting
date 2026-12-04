import { $Enums } from "@prisma/client"
import { MenuIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { RoleSetDto } from "@/features/membership/types"
import { membershipRoleSetToArray } from "@/features/membership/utils/membership-role-set-to-array"
import { Link } from "@/i18n/navigation"
import { MenuNavItems } from "./menu-nav-items"

type MainMenuDropDownProps = {
  membershipRoles: RoleSetDto
}
const MainMenuDropdown = ({ membershipRoles }: MainMenuDropDownProps) => {
  const navItems = MenuNavItems()
  const showNavItem = (rolesNeeded: $Enums.MembershipRole[], membershipRoles: RoleSetDto) => {
    const membershipRolesSet = membershipRoleSetToArray(membershipRoles)
    return rolesNeeded.filter((role) => membershipRolesSet.includes(role)).length > 0
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          <MenuIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        {navItems.map((navItem) =>
          showNavItem(navItem.rolesNeeded, membershipRoles) ? (
            <DropdownMenuItem key={navItem.title} asChild>
              <Link href={navItem.href}>
                {navItem.icon}
                <span>{navItem.title}</span>
              </Link>
            </DropdownMenuItem>
          ) : null,
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export { MainMenuDropdown }
