import { getLocale } from "next-intl/server"
import WelcomeEmail from "@/emails/auth/email-welcome"
import { fromEmailAddress, resend } from "@/lib/resend"
import { slotBookPath, slotsEventsPath } from "@/paths"
import { getBaseUrl } from "@/utils/url"

type sendWelcomeEmailArgs = {
  username: string
  organizationName: string
  email: string
  slotId?: string
}
export const sendWelcomeEmail = async (args: sendWelcomeEmailArgs) => {
  const { username, organizationName, email, slotId = undefined } = args

  console.log(`in sendWelcomeEmail: username=${username}`)
  let eventsBookingLink: string
  if (!slotId) {
    eventsBookingLink = getBaseUrl() + slotsEventsPath()
  } else eventsBookingLink = getBaseUrl() + slotBookPath(slotId)

  return await resend.emails.send({
    from: fromEmailAddress(),
    to: email,
    subject: `Welcome Email to ${username}(${email}) from Ganeshyoga Booking System (GBS)`,
    react: (
      <WelcomeEmail
        username={username}
        organizationName={organizationName}
        email={email}
        url={eventsBookingLink}
        locale={await getLocale()}
      />
    ),
  })
}
