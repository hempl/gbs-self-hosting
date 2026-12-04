import { $Enums } from "@prisma/client"
import { ReactElement } from "react"

export type NavItem = {
  title: string
  href: string
  icon: ReactElement<{ className?: string }, string>
  rolesNeeded: $Enums.MembershipRole[]
  separator?: boolean
}
