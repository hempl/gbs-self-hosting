import { User } from "@prisma/client"
import clsx from "clsx"
import { LucidePencil } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { OrganizationList } from "@/features/organization/components/organization-list"
import { OrganizationRoleList } from "@/features/organization/components/organization-role-list"
import { accountProfileEditPath } from "@/paths"

type UserItemProps = {
  user: User
  isDetail?: boolean
}

const UserItem = ({ user, isDetail }: UserItemProps) => {
  const editButton = (
    <Button variant="outline" size="icon" asChild>
      <Link prefetch href={accountProfileEditPath()}>
        <LucidePencil />
      </Link>
    </Button>
  )

  return (
    <div className={clsx("w-full flex flex-col gap-y-4", { "max-w-145": isDetail, "max-w-105": !isDetail })}>
      <div className={clsx("w-full flex gap-x-1", { "max-w-145": isDetail, "max-w-105": !isDetail })}>
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="flex gap-2">
              <span className="text-lg font-semibold truncate">{user.username}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="y-flex gap-y-4 space-y-2">
              <div className="text-lg font-semibold truncate">{user.email}</div>
              <div className="text-sm text-muted-foreground text-left">
                {user.emailVerified ? "emailVerified" : "not emailVerified"}
              </div>
              <div>
                <OrganizationRoleList />
              </div>
            </div>
          </CardContent>
        </Card>
        <div className="flex flex-col gap-y-1">{isDetail ? <>{editButton}</> : <>{editButton}</>}</div>
      </div>
    </div>
  )
}

export { UserItem }
