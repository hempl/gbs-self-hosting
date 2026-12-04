import { useTranslations } from "next-intl"
import { CardCompact } from "@/components/card-compact"
import { Heading } from "@/components/heading"
import { PasswordChangeForm } from "@/features/password/components/password-change-form"
import { AccountTabs } from "../_navigation/tabs"

const PasswordPage = () => {
  const t = useTranslations("PasswordPage")
  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Heading title={t("title")} description={t("description")} tabs={<AccountTabs />} />

      <div className="flex-1 flex flex-col items-center">
        <CardCompact
          title={t("change-password")}
          description={t("description_2")}
          className="w-full max-w-105 animate-fade-from-top"
          content={<PasswordChangeForm />}
        />
      </div>
    </div>
  )
}

export default PasswordPage
