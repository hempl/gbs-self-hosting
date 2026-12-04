"use client"

import { $Enums } from "@prisma/client"
import { useState } from "react"
import { useAuth } from "@/features/auth/hooks/use-auth"
import { RoleSetDto } from "@/features/membership/types"
import { membershipRoleSetToArray } from "@/features/membership/utils/membership-role-set-to-array"
import { usePathname } from "@/i18n/navigation"
import { cn } from "@/lib/utils"
import { getActivePath } from "@/utils/get-active-path"
import { MenuNavItems } from "../../menu-nav-items"
import { NavItem } from "../types"
import { SidebarItem } from "./sidebar-item"

const Sidebar = () => {
  const { user, isFetched, membershipRoles } = useAuth()
  const pathname = usePathname()

  const navItems: NavItem[] = MenuNavItems()

  const { activeIndex } = getActivePath(
    pathname,
    navItems.map((item) => item.href),
  )

  const [isTransition, setTransition] = useState(false)
  const [isOpen, setOpen] = useState(false)

  const handleToggle = (open: boolean) => {
    setTransition(true)
    setOpen(open)
    setTimeout(() => {
      setTransition(false)
    }, 200)
  }

  const showNavItem = (rolesNeeded: $Enums.MembershipRole[], membershipRoles: RoleSetDto) => {
    const membershipRolesSet = membershipRoleSetToArray(membershipRoles)
    return rolesNeeded.filter((role) => membershipRolesSet.includes(role)).length > 0
  }

  if (!user || !isFetched || !membershipRoles) {
    return <div className="w-19.5 bg-background hidden md:flex" />
  }

  return (
    <nav
      className={cn(
        "animate-sidebar-from-left",
        "bg-background",
        "h-screen border-r pt-24",
        isTransition && "duration-200",
        isOpen ? "md:w-60 w-19.5" : "w-19.5",
        "hidden md:flex",
      )}
      onMouseEnter={() => handleToggle(true)}
      onMouseLeave={() => handleToggle(false)}
    >
      <div className="px-3 py-2">
        <nav className="space-y-2">
          {navItems.map((navItem, index) =>
            showNavItem(navItem.rolesNeeded, membershipRoles) ? (
              <SidebarItem key={navItem.title} isOpen={isOpen} isActive={activeIndex === index} navItem={navItem} />
            ) : null,
          )}
        </nav>
      </div>
    </nav>
  )
}

export { Sidebar }
