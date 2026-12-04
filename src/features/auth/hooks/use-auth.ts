import { User } from "@prisma/client"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { getMembershipRoles } from "@/app/[locale]/(gaa)/_navigation/sidebar/actions/get-membership-roles"
import { RoleSetDto } from "@/features/membership/types"
import { getAuth } from "../actions/get-auth"

const useAuth = () => {
  const [user, setUser] = useState<User | null>(null)

  const [isFetched, setFetched] = useState(false)
  const [membershipRoles, setMembershipRoles] = useState<RoleSetDto | null>(null)

  const pathname = usePathname()

  useEffect(() => {
    const fetchUser = async () => {
      const { user } = await getAuth()
      setUser(user)
      setFetched(true)
    }
    fetchUser()
  }, [pathname])
  useEffect(() => {
    const fetchMembershipRoles = async (user: User) => {
      const membershipRoles = await getMembershipRoles(user.id)

      setMembershipRoles(membershipRoles)
    }
    if (user) {
      fetchMembershipRoles(user)
    }
  }, [user])

  return { user, isFetched, membershipRoles }
}

export { useAuth }
