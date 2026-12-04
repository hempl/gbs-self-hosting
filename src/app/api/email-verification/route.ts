import { redirect } from "next/navigation"
import { type NextRequest } from "next/server"
import { emailVerificationRequest } from "@/features/auth/actions/email-verification-request"
import { emailVerificationPath, homePath } from "@/paths"
import { getBaseUrl } from "@/utils/url"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const id = searchParams.get("id")
  const email = searchParams.get("email")
  const code = searchParams.get("code")

  if (!id || !email || !code) {
    redirect(getBaseUrl() + emailVerificationPath())
  }
  const verified = await emailVerificationRequest(id, email, code)

  if (!verified) {
    redirect(getBaseUrl() + emailVerificationPath())
  }
  redirect(getBaseUrl() + homePath())
}
