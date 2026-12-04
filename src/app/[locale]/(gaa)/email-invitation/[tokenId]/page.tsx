import { getTranslations } from "next-intl/server"
import { CardCompact } from "@/components/card-compact"
import { InvitationAcceptForm } from "@/features/invitation/components/invitation-accept-form"

type EmailInvitationPageProps = {
  params: Promise<{
    tokenId: string
  }>
}

const EmailInvitationPage = async ({ params }: EmailInvitationPageProps) => {
  const { tokenId } = await params
  const t = await getTranslations("EmailInvitationPage")
  return (
    <div className="flex-1 flex flex-col justify-center items-center">
      <CardCompact
        title={t("title")}
        description={t("description")}
        className="w-full max-w-105 animate-fade-from-top"
        content={<InvitationAcceptForm tokenId={tokenId} />}
      />
    </div>
  )
}

export default EmailInvitationPage
