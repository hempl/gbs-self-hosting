import { useTranslations } from "next-intl"
import { CardCompact } from "@/components/card-compact"
import { PasswordForgotForm } from "@/features/password/components/password-forgot-form"

const PasswordForgotPage = () => {
  const t = useTranslations("PasswordForgotPage")
  return (
    <div className="flex-1 flex flex-col justify-center items-center">
      <CardCompact
        title={t("title")}
        description={t("description")}
        className="w-full max-w-105 animate-fade-from-top"
        content={<PasswordForgotForm />}
      />
    </div>
  )
}

export default PasswordForgotPage
