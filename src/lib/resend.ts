import { Resend } from "resend"

export const fromEmailAddress = () => process.env.FROM_EMAIL_ADDRESS ?? ""

export const resend = new Resend(process.env.RESEND_API_KEY)
