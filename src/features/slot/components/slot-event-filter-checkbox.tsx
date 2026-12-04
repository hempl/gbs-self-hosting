"use client"

import { CheckedState } from "@radix-ui/react-checkbox"
import { useTranslations } from "next-intl"
import { useQueryState } from "nuqs"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel, FieldTitle } from "@/components/ui/field"
import { eventFilterParser } from "../search-params"

const SlotEventFilterCheckbox = () => {
  const t = useTranslations("SlotEventFilterCheckbox")
  const [checked, setChecked] = useQueryState("events", eventFilterParser)

  const handleChecked = (checked: CheckedState) => {
    setChecked(checked as boolean)
  }

  return (
    <FieldGroup>
      <FieldLabel>
        <Field orientation="horizontal">
          <Checkbox name="eventsFilter" id="eventsFilter" checked={checked} onCheckedChange={handleChecked} />
          <FieldContent className="">
            <FieldTitle>{t("filter-events")}</FieldTitle>
            <FieldDescription>{t("filter-events-text")}</FieldDescription>
          </FieldContent>
        </Field>
      </FieldLabel>
    </FieldGroup>
  )
}

export { SlotEventFilterCheckbox }
