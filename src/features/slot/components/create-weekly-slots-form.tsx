"use client"

import { add } from "date-fns"
import { useLocale, useTranslations } from "next-intl"
import { useActionState, useState } from "react"
// DateTime components
import * as React from "react"
import { FieldError } from "@/components/form/field-error"
import { Form } from "@/components/form/form"
import { SubmitButton } from "@/components/form/submit-button"
import { ActionState, EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state"
import { QuantityStepper } from "@/components/quantity-input/quantity-stepper"
import { SelectInput, SelectItem } from "@/components/select-input"
import { DateTimePicker, TimePicker } from "@/components/ui/date-time-picker"
import { Label } from "@/components/ui/label"
import { LabelMandatory } from "@/components/ui/label-mandatory"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { InstructorDTO } from "@/features/instructor/queries/get-instructors"
import { instructorsToSelectItems } from "@/features/instructor/utils/instructors-to-select-items"
import { LocationDTO } from "@/features/location/queries/get-locations"
import { locationsToSelectItems } from "@/features/location/utils/locations-to-select-items"
import { getLocaleObjByLocaleStr } from "@/lib/date-fns"
import { dateOfNextWeekday, weekdaysInPeriod } from "@/utils/date-time-helpers"
import { createWeeklySlots } from "../actions/create-weekly-slots"
import { SLOT_TOTAL_CAPACITY_DEFAULT } from "../constants"
import { SlotWithMetadata } from "../types"

type CreateWeeklySlotsFormProps = {
  courseId: string
  instructors: InstructorDTO[]
  locations: LocationDTO[]
  onCreateSlot?: (slot: SlotWithMetadata | undefined) => void
}
const CreateWeeklySlotsForm = ({ courseId, instructors, locations, onCreateSlot }: CreateWeeklySlotsFormProps) => {
  const t = useTranslations("CreateWeeklySlotsForm")
  const localeStr = useLocale()
  const localeObj = getLocaleObjByLocaleStr(localeStr)

  const instructorSelectItemEmpty: SelectItem[] = [{ label: "-----", value: "null" }]
  const instructorSelectItems = instructorSelectItemEmpty.concat(instructorsToSelectItems(instructors))
  const locationSelectItemEmpty: SelectItem[] = [{ label: "-----", value: "null" }]
  const locationSelectItems = locationSelectItemEmpty.concat(locationsToSelectItems(locations))

  const [actionState, action] = useActionState(createWeeklySlots.bind(null, courseId), EMPTY_ACTION_STATE)

  // weekday
  const defaultWeekdayIndex = "1" // monday
  const [weekday, setWeekday] = useState(defaultWeekdayIndex)
  const weekdayItems: SelectItem[] = [
    { label: t("sunday"), value: "0" },
    { label: t("monday"), value: "1" },
    { label: t("tuesday"), value: "2" },
    { label: t("wednesday"), value: "3" },
    { label: t("thursday"), value: "4" },
    { label: t("friday"), value: "5" },
    { label: t("saturday"), value: "6" },
  ]
  // fromDate
  const [fromDate, setFromDate] = useState<Date>(new Date())
  // toDate
  const tempFromDate = new Date(fromDate)
  const [toDate, setToDate] = useState<Date>(new Date(tempFromDate.setDate(fromDate.getDate() + 7)))
  // numberOfSlots
  const [numberOfSlots, setNumberOfSlots] = useState<number>(
    weekdaysInPeriod(fromDate, toDate, parseInt(weekday)).length,
  )
  const [lengthInMinutes, setLengthInMinutes] = useState<number>(90)
  const [totalCapacity, setTotalCapacity] = useState<number>(SLOT_TOTAL_CAPACITY_DEFAULT)
  // instructor
  const [instructor, setInstructor] = useState(instructorSelectItemEmpty[0].value)
  const [location, setLocation] = useState(locationSelectItemEmpty[0].value)
  const [startTime, setStartTime] = useState<Date | undefined>(new Date())

  // handlers
  const handleWeekdayChange = (weekday: string) => {
    setWeekday(weekday)

    setNumberOfSlots(weekdaysInPeriod(fromDate, toDate, parseInt(weekday)).length)
  }

  const handleNumberOfSlotsChange = (numOfSlots: number) => {
    setNumberOfSlots(numOfSlots)
    // numberOfSlots should be stable, toDate should vary dependent on numberOfSlots
    const tempFromDate = new Date(fromDate)
    setToDate(add(dateOfNextWeekday(tempFromDate, parseInt(weekday)), { days: 7 * (numOfSlots - 1) + 1 }))
  }

  const handleFromDateChange = (date: Date | undefined) => {
    if (date) {
      setFromDate(date)
      const numOfDates = weekdaysInPeriod(date, toDate, parseInt(weekday)).length
      setNumberOfSlots(numOfDates)
    }
  }

  const handleToDateChange = (date: Date | undefined) => {
    if (date) {
      setToDate(date)

      const numOfDates = weekdaysInPeriod(fromDate, date, parseInt(weekday)).length
      setNumberOfSlots(numOfDates)
    }
  }

  const handleSuccess = (actionState: ActionState) => {
    onCreateSlot?.(actionState.data as SlotWithMetadata)
  }

  return (
    <Form action={action} actionState={actionState} onSuccess={handleSuccess}>
      <div className="w-full flex flex-col gap-y-2 justify-center max-w-105">
        {/* weekday */}
        <div className="grid grid-cols-2 gap-2">
          <LabelMandatory className="flex-1" htmlFor="weekday">
            {t("weekday")}
          </LabelMandatory>

          <SelectInput
            id="weekday"
            name="weekday"
            items={weekdayItems}
            value={weekday}
            onValueChange={handleWeekdayChange}
          />
          <FieldError actionState={actionState} name="weekday" />
        </div>
      </div>

      {/* numberOfSlots */}
      <div className="grid grid-cols-2 gap-2">
        <LabelMandatory className="md:text-sm gap-x-2" htmlFor="numberOfSlots">
          {t("number-of-slots")}
        </LabelMandatory>

        <QuantityStepper
          className="rounded-md w-23"
          size="sm"
          id="numberOfSlots"
          name="numberOfSlots"
          value={numberOfSlots}
          onValueChange={handleNumberOfSlotsChange}
        />
        <FieldError actionState={actionState} name="numberOfSlots" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* fromDate */}
        <div className="space-y-2">
          <LabelMandatory htmlFor="fromDate">{t("from-date")}</LabelMandatory>
          <DateTimePicker
            id="fromDate"
            name="fromDate"
            locale={localeObj}
            placeholder={new Date().toString()}
            displayFormat={{ hour24: "PP", hour12: "PP" }}
            granularity="day"
            value={fromDate}
            onChange={handleFromDateChange}
          />
          <FieldError actionState={actionState} name="fromDate" />
        </div>

        {/* toDate */}
        <div className="space-y-2">
          <LabelMandatory htmlFor="toDate">{t("to-date")}</LabelMandatory>
          <DateTimePicker
            className="rounded-md"
            id="toDate"
            name="toDate"
            locale={localeObj}
            placeholder={new Date().toString()}
            displayFormat={{ hour24: "PP", hour12: "PP" }}
            granularity="day"
            value={toDate}
            onChange={handleToDateChange}
          />
          <FieldError actionState={actionState} name="toDate" />
        </div>
      </div>

      <Separator />

      <div className="grid grid-cols-2 gap-4">
        {/* startTime */}
        <div>
          <LabelMandatory htmlFor="startTime">{t("start-time")}</LabelMandatory>
          <TimePicker id="startTime" name="startTime" granularity="minute" date={startTime} onChange={setStartTime} />
          <FieldError actionState={actionState} name="startTime" />
        </div>
        <div>
          {/* lengthInMinutes */}
          <div className="space-y-4">
            <div>
              <LabelMandatory>{t("length-in-minutes")}</LabelMandatory>
            </div>
          </div>
          <QuantityStepper
            className="rounded-md w-23"
            size="sm"
            id="lengthInMinutes"
            name="lengthInMinutes"
            max={3600}
            step={15}
            value={lengthInMinutes}
            onValueChange={setLengthInMinutes}
          />
          <FieldError actionState={actionState} name="lengthInMinutes" />
        </div>
      </div>

      {/* totalCapacity */}
      <div className="grid grid-cols-1 gap-2">
        <LabelMandatory className="mt-2" htmlFor="totalCapacity">
          {t("total-capacity")}
        </LabelMandatory>

        <QuantityStepper
          className="rounded-md w-23"
          size="sm"
          id="totalCapacity"
          name="totalCapacity"
          value={totalCapacity}
          onValueChange={setTotalCapacity}
        />
        <FieldError actionState={actionState} name="totalCapacity" />
      </div>
      <div className="grid grid-cols-1 gap-2">
        {/* instructor */}
        <Label htmlFor="instructor">{t("instructor")}</Label>
        <SelectInput
          id="instructor"
          name="instructor"
          value={instructor}
          onValueChange={setInstructor}
          items={instructorSelectItems}
        />
        <FieldError actionState={actionState} name="instructor" />

        {/* location */}
        <Label htmlFor="location">{t("location")}</Label>
        <SelectInput
          id="location"
          name="location"
          value={location}
          onValueChange={setLocation}
          items={locationSelectItems}
        />
        <FieldError actionState={actionState} name="location" />

        {/* content */}
        <Label htmlFor="content">{t("content")}</Label>
        <Textarea
          className="md:text-sm"
          name="content"
          placeholder={t("placeholder-content")}
          rows={2}
          // onChange={handleContent}
          // value={content}
          defaultValue={(actionState.payload?.get("content") as string) ?? ""}
        />
        <FieldError actionState={actionState} name="content" />
      </div>
      <SubmitButton label={t("create-slots")} />
    </Form>
  )
}

export { CreateWeeklySlotsForm }
