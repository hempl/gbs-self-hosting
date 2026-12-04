import { getTranslations } from "next-intl/server"
import { CardCompact } from "@/components/card-compact"
import { PasswordResetForm } from "@/features/password/components/password-reset-form"

type PasswordResetPageProps = {
  params: Promise<{
    tokenId: string
  }>
}

const PasswordResetPage = async ({ params }: PasswordResetPageProps) => {
  const { tokenId } = await params
  const t = await getTranslations("PasswordResetPage")

  return (
    <div className="flex-1 flex flex-col justify-center items-center">
      <CardCompact
        title={t("title")}
        description={t("description")}
        className="w-full max-w-105 animate-fade-from-top"
        content={<PasswordResetForm tokenId={tokenId} />}
      />
    </div>
  )
}

export default PasswordResetPage
