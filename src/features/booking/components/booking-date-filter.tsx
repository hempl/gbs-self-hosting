"use client"

import { useLocale, useTranslations } from "next-intl"
import { useQueryState } from "nuqs"
import { DateTimePicker } from "@/components/ui/date-time-picker"
import { Label } from "@/components/ui/label"
import { getLocaleObjByLocaleStr } from "@/lib/date-fns"
import { dateFilterParser } from "../search-params"

const BookingDateFilter = () => {
  const t = useTranslations("BookingDateFilter")
  const localeStr = useLocale()
  const localeObj = getLocaleObjByLocaleStr(localeStr)

  const [fromDate, setFromDate] = useQueryState("fromDate", dateFilterParser.fromDate)
  const [toDate, setToDate] = useQueryState("toDate", dateFilterParser.toDate)

  const handleFromDate = (fromDate: Date | undefined) => {
    if (fromDate) {
      if (fromDate <= toDate) {
        setFromDate(fromDate)
      }
    }
  }

  const handleToDate = (toDate: Date | undefined) => {
    if (toDate) {
      if (fromDate <= toDate) {
        setToDate(toDate)
      }
    }
  }

  return (
    <div className="flex gap-x-2">
      <div className="flex-1 space-y-2">
        <Label htmlFor="_fromDate">{t("from-date")}</Label>

        <DateTimePicker
          id={"_fromDate"}
          name={"_fromDate"}
          value={fromDate}
          onChange={handleFromDate}
          locale={localeObj}
          displayFormat={{ hour24: "PP", hour12: "PP" }}
          granularity="day"
        />
      </div>
      <div className="flex-1 space-y-2">
        <Label htmlFor="_toDate">{t("to-date")}</Label>
        <DateTimePicker
          id={"_toDate"}
          name={"_toDate"}
          value={toDate}
          onChange={handleToDate}
          locale={localeObj}
          displayFormat={{ hour24: "PP", hour12: "PP" }}
          granularity="day"
        />
      </div>
    </div>
  )
}

export { BookingDateFilter }
