import { getLocale } from "next-intl/server"
import EmailPasswordReset from "@/emails/password/email-password-reset"
import { fromEmailAddress, resend } from "@/lib/resend"

export const sendEmailPasswordReset = async (username: string, email: string, passwordResetLink: string) => {
  return await resend.emails.send({
    from: fromEmailAddress(),
    to: email,
    subject: "Password Reset from GBS (Ganeshyoga Booking System)",
    react: <EmailPasswordReset toName={username} url={passwordResetLink} locale={await getLocale()} />,
  })
}
