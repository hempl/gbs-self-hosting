"use server"

import { getLocale } from "next-intl/server"
import { deleteSessionCookie } from "@/features/auth/utils/session-cookie"
import { redirect } from "@/i18n/navigation"
import { invalidateSession } from "@/lib/lucia"
import { signInPath } from "@/paths"
import { getAuth } from "./get-auth"

export const signOut = async () => {
  const { session } = await getAuth()

  if (!session) {
    return redirect({ href: signInPath(), locale: await getLocale() })
  }

  await invalidateSession(session.id)
  await deleteSessionCookie()

  return redirect({ href: signInPath(), locale: await getLocale() })
}
