import { getTranslations } from "next-intl/server"
import { Heading } from "@/components/heading"
import { UserItem } from "@/features/account/components/user-item"
import { getAuth } from "@/features/auth/actions/get-auth"
import { AccountTabs } from "../_navigation/tabs"

const ProfilePage = async () => {
  const t = await getTranslations("ProfilePage")
  const { user } = await getAuth()

  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Heading title={t("title")} description={t("description")} tabs={<AccountTabs />} />

      <div className="flex-1 flex flex-col items-center">{user ? <UserItem user={user} isDetail={true} /> : null}</div>
    </div>
  )
}

export default ProfilePage
