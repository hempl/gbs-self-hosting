// import { getMembershipRoleSet } from "@/features/membership/data"
// import { getActiveOrganizationByUser } from "@/features/organization/queries/get-active-organization-by-user"

// const [roleSet, setRoleSet] = useState<RoleSetDto | null>(null)

// const useAuth = () => {
//   const [user, setUser] = useState<User | null>(null)

//   const [isFetched, setFetched] = useState(false)

//   const pathname = usePathname()

//   useEffect(() => {
//     const fetchUser = async () => {
//       const { user } = await getAuth()
//       setUser(user)
//       const aRoleSet = {
//         adminRole: false,
//         instructorRole: false,
//         memberRole: true,
//         plannerRole: true,
//       }
//       setRoleSet(aRoleSet)
//       setFetched(true)
//     }
//     fetchUser()
//   }, [pathname])

//   return { user, isFetched }
// }
