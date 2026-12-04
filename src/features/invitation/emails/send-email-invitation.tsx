import EmailInvitation from "@/emails/invitation/email-invitation"
import { fromEmailAddress, resend } from "@/lib/resend"

export const sendEmailInvitation = async (
  username: string,
  organizationName: string,
  email: string,
  emailInvitationLink: string,
) => {
  return await resend.emails.send({
    from: fromEmailAddress(),
    to: email,
    subject: `Invitation to ${organizationName} from Ganeshyoga Booking System (GBS)`,
    react: <EmailInvitation fromUser={username} fromOrganization={organizationName} url={emailInvitationLink} />,
  })
}
