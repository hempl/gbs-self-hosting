import { getLocale, getTranslations } from "next-intl/server"
import EmailVerification from "@/emails/auth/email-verification"
import { fromEmailAddress, resend } from "@/lib/resend"

export const sendEmailVerification = async (
  username: string,
  email: string,
  verificationLink: string,
  verificationCode: string,
) => {
  const t = await getTranslations("sendEmailVerification")
  return await resend.emails.send({
    from: fromEmailAddress(),
    to: email,
    subject: t("subject"),
    react: (
      <EmailVerification
        toName={username}
        verificationLink={verificationLink}
        code={verificationCode}
        locale={await getLocale()}
      />
    ),
  })
}
