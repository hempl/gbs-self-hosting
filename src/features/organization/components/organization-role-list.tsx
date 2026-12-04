import { membershipRoleSetToString } from "@/features/membership/utils/membership-role-set-to-string"
import { getOrganizationsByUser } from "../queries/get-organizations-by-user"

const OrganizationRoleList = async () => {
  const organizations = await getOrganizationsByUser()
  return (
    <div className="text-sm text-muted-foreground">
      {organizations.map((organization) => {
        return (
          <div key={organization.id}>
            <p>
              <b>{`${organization.name}: `}</b>
            </p>
            <p>{`${membershipRoleSetToString(organization.membershipByUser.roleSet)}`}</p>
          </div>
        )
      })}
    </div>
  )
}

export { OrganizationRoleList }
