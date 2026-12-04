import { prisma } from "@/lib/prisma"
import { emailInvitationPath } from "@/paths"
import { generateRandomToken, hashToken } from "@/utils/crypto"
import { getBaseUrl } from "@/utils/url"

// const EMAIL_INVITATION_TOKEN_LIFETIME_MS = 1000 * 60 * 60 * 24 * 2 // 2 days

export const generateInvitationLink = async (organizationId: string, email: string, invitedByUserId: string) => {
  await prisma.invitation.deleteMany({
    where: {
      organizationId,
      email,
    },
  })

  const tokenId = generateRandomToken()
  const tokenHash = hashToken(tokenId)
  await prisma.invitation.create({
    data: {
      tokenHash,
      organizationId,
      email,
      invitedByUserId,
      // expiresAt: new Date(Date.now() + EMAIL_INVITATION_TOKEN_LIFETIME_MS),
    },
  })
  const pageUrl = getBaseUrl() + emailInvitationPath()
  const emailInvitationLink = pageUrl + `/${tokenId}`

  return emailInvitationLink
}
