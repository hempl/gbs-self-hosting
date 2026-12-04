"use server"

import { getTranslations } from "next-intl/server"

type SlotLengthInMinutesProps = {
  className?: string
  lengthInMinutes: number
}

const getMinutes = (minutes: number): number => {
  return minutes % 60
}

const getHours = (minutes: number): number => {
  return Math.floor(minutes / 60)
}

const getDays = (minutes: number): number => {
  return Math.floor(minutes / 1440) // 24 * 60 = 1440 = minutes of a day
}

const pad = (n: number): string => n.toString().padStart(2, "0")

const SlotLengthInMinutes = async ({ className, lengthInMinutes }: SlotLengthInMinutesProps) => {
  const t = await getTranslations("SlotLengthInMinutes")
  const lenghtInMinutesToString = (minutes: number): string => {
    const m: number = getMinutes(minutes)
    const h: number = getHours(minutes)
    const d: number = getDays(minutes)

    if (d < 1) {
      return `${pad(h)}:${pad(m)}`
    }
    if (d === 1) {
      const hours = h - 24
      return `${d} ${t("day")} (${hours}:${pad(m)})`
    }
    const hours = h - 24 * d

    return `${d} ${t("days")} (${hours}:${pad(m)})`
  }

  return <span className={className}>{lenghtInMinutesToString(lengthInMinutes)}</span>
}

export { SlotLengthInMinutes }
