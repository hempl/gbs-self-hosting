"use server"
import { prisma } from "@/lib/prisma"
import { validateEmailVerificationCode } from "../utils/validate-email-verification-code"

export const emailVerificationRequest = async (id: string, email: string, code: string) => {
  try {
    const validCode = await validateEmailVerificationCode(id, email, code)

    if (!validCode) {
      return false
    }

    await prisma.session.deleteMany({
      where: { userId: id },
    })

    await prisma.user.update({
      where: { id },
      data: { emailVerified: true },
    })
  } catch (error) {
    console.log(`ERROR: Your request did not succeed. ${JSON.stringify(error)}`)
    return false
  }

  return true
}
