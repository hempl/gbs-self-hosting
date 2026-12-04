import { getTranslations } from "next-intl/server"
import { Suspense } from "react"
import { CardCompact } from "@/components/card-compact"
import { toActionState } from "@/components/form/utils/to-action-state"
import { Heading } from "@/components/heading"
import { Spinner } from "@/components/spinner"
import { ProfileEditForm } from "@/features/account/components/profile-edit-form"
import { getAuth } from "@/features/auth/actions/get-auth"

const ProfileEditPage = async () => {
  const t = await getTranslations("ProfileEditPage")
  const { user } = await getAuth()

  if (!user) {
    toActionState("ERROR", t("ERROR-user-not-found"))
    return <></>
  }

  return (
    <div className="flex1 flex flex-col gap-y-8">
      <Heading title={t("title")} description={t("description")} />

      <Suspense fallback={<Spinner />}>
        <div className="flex1 flex flex-col justify-center items-center">
          <CardCompact
            title={t("card-title")}
            description={t("card-description")}
            className="w-full max-w-105 animate-fade-from-top"
            content={<ProfileEditForm userProfile={user} />}
          />
        </div>
      </Suspense>
    </div>
  )
}

export default ProfileEditPage
