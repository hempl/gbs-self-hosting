"use server"

import { cookies } from "next/headers"

export const getCookieByKey = async (key: string) => {
  const cookie = (await cookies()).get(key)
  if (!cookie) {
    return null
  }
  return cookie.value
}

export const setCookieByKey = async (key: string, value: string) => {
  const cookieStore = await cookies()
  cookieStore.set(key, value)
}

export const deleteCookieByKey = async (key: string) => {
  const cookieStore = await cookies()
  cookieStore.delete(key)
}
