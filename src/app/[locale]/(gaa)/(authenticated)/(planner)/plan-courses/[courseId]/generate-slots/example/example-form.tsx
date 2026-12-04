"use client"
// This example-form has been worked on for weeks in order to get it rendered
// on mobile and desktop - labtop right. It still is faulty on mobile and I
// don't know the reason why.
// I leave it here, because I don't want to start from scratch again, if needed.

import { add } from "date-fns"
import { useLocale, useTranslations } from "next-intl"
import { useActionState, useState } from "react"
import { FieldError } from "@/components/form/field-error"
import { Form } from "@/components/form/form"
import { SubmitButton } from "@/components/form/submit-button"
import { EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state"
import { QuantityStepper } from "@/components/quantity-input/quantity-stepper"
import { SelectInput, SelectItem } from "@/components/select-input"
import { DateTimePicker, TimePicker } from "@/components/ui/date-time-picker"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { InstructorDTO } from "@/features/instructor/queries/get-instructors"
import { instructorsToSelectItems } from "@/features/instructor/utils/instructors-to-select-items"
import { LocationDTO } from "@/features/location/queries/get-locations"
import { locationsToSelectItems } from "@/features/location/utils/locations-to-select-items"
import { createDailySlots } from "@/features/slot/actions/create-daily-slots"
import { getLocaleObjByLocaleStr } from "@/lib/date-fns"

type ExampleFormProps = {
  courseId: string
  instructors: InstructorDTO[]
  locations: LocationDTO[]
}

const ExampleForm = ({ courseId, instructors, locations }: ExampleFormProps) => {
  const t = useTranslations("CreateDailySlotsForm")
  const localeStr = useLocale()
  const localeObj = getLocaleObjByLocaleStr(localeStr)
  const [actionState, action] = useActionState(createDailySlots.bind(null, courseId), EMPTY_ACTION_STATE)

  const instructorSelectItemEmpty: SelectItem[] = [{ label: "-----", value: "null" }]
  const instructorSelectItems = instructorSelectItemEmpty.concat(instructorsToSelectItems(instructors))

  const locationSelectItemEmpty: SelectItem[] = [{ label: "-----", value: "null" }]
  const locationSelectItems = locationSelectItemEmpty.concat(locationsToSelectItems(locations))

  // numberOfSlots
  const [numberOfSlots, setNumberOfSlots] = useState<number>(5)
  const handleNumberOfSlotsChange = (numOfSlots: number) => {
    setNumberOfSlots(numOfSlots)
    setToDate(add(fromDate, { days: numOfSlots - 1 }))
  }

  // fromDate
  const [fromDate, setFromDate] = useState<Date>(new Date())
  const handleFromDateChange = (date: Date | undefined) => {
    if (date) {
      setFromDate(date)
      setToDate(add(date, { days: numberOfSlots - 1 }))
    }
  }

  // toDate
  const nowPlusNumberOfSlots = add(new Date(), { days: numberOfSlots })
  const [toDate, setToDate] = useState<Date>(nowPlusNumberOfSlots)
  const handleToDateChange = (date: Date | undefined) => {
    if (date) {
      setToDate(date)
      setFromDate(add(date, { days: -(numberOfSlots - 1) }))
    }
  }

  // startTime
  const [startTime, setStartTime] = useState<Date | undefined>(new Date())

  // lengthInMinutes
  const [lengthInMinutes, setLengthInMinutes] = useState<number>(90)

  // instructor
  const [instructor, setInstructor] = useState(instructorSelectItemEmpty[0].value)

  // location
  const [location, setLocation] = useState(locationSelectItemEmpty[0].value)

  return (
    <Form action={action} actionState={actionState}>
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-x-2 gap-y-4 sm:grid-cols-6">
          <div className="sm:col-span-6">
            <Label htmlFor="numberOfSlots">{t("number-of-slots")}</Label>

            <div className="mt-2">
              <QuantityStepper
                size="sm"
                id="numberOfSlots"
                name="numberOfSlots"
                value={numberOfSlots}
                onValueChange={handleNumberOfSlotsChange}
              />
              <FieldError actionState={actionState} name="numberOfSlots" />
            </div>
          </div>

          <div className="sm:col-span-3 sm:col-start-1">
            <Label htmlFor="fromDate">{t("from-date")}</Label>
            <div className="mt-2">
              <DateTimePicker
                className="rounded-md focus:outline-none focus-within:outline-1 focus-within:ring-ring/50"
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
          </div>

          {/* toDate */}
          <div className="sm:col-span-3">
            <Label htmlFor="toDate">{t("to-date")}</Label>
            <div className="mt-2">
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
        </div>

        <div className="mt-2 grid grid-cols-1 gap-x-2 gap-y-4 sm:grid-cols-6">
          <div className="sm:col-span-2 sm:col-start-1">
            <Label htmlFor="startTime">{t("start-time")}</Label>
            <div className="mt-2">
              <TimePicker
                id="startTime"
                name="startTime"
                granularity="minute"
                date={startTime}
                onChange={setStartTime}
              />
              <FieldError actionState={actionState} name="startTime" />
            </div>
          </div>

          <div className="sm:col-span-2">
            <div>
              {/* lengthInMinutes */}
              <Label htmlFor="length-in-minutes">{t("length-in-minutes")}</Label>
              <div className="mt-2">
                <QuantityStepper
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
          </div>

          <div className="sm:col-start-1 sm:col-span-6">
            <Label htmlFor="instructor">{t("instructor")}</Label>
            <div className="mt-2">
              <SelectInput
                id="instructor"
                name="instructor"
                value={instructor}
                onValueChange={setInstructor}
                items={instructorSelectItems}
              />
              <FieldError actionState={actionState} name="instructor" />
            </div>
          </div>

          <div className="sm:col-span-6">
            <Label htmlFor="location">{t("location")}</Label>
            <div className="mt-2">
              <SelectInput
                id="location"
                name="location"
                value={location}
                onValueChange={setLocation}
                items={locationSelectItems}
              />
              <FieldError actionState={actionState} name="location" />
            </div>
          </div>

          <div className="sm:col-span-6">
            <Label htmlFor="content">{t("content")}</Label>
            <div className="mt-2">
              <Textarea
                className="md:text-sm"
                id="content"
                name="content"
                placeholder={t("placeholder-content")}
                defaultValue={(actionState.payload?.get("content") as string) ?? ""}
                rows={2}
              />
              <FieldError actionState={actionState} name="content" />
            </div>
          </div>
        </div>
      </div>

      <SubmitButton label={t("create-slots")} />
    </Form>
  )
}

export { ExampleForm }
