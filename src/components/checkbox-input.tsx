"use client"

import { CheckedState } from "@radix-ui/react-checkbox"
import { useState } from "react"
import { Checkbox } from "./ui/checkbox"
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel, FieldTitle } from "./ui/field"

type CheckboxInputProps = {
  value: boolean
}

const CheckboxInput = ({ value }: CheckboxInputProps) => {
  // const handleCheckbox = (event: React.ChangeEvent<HTMLInputElement>) => {
  //   onChange(event.target.value)
  // }
  const [checked, setChecked] = useState<boolean>(value)
  const handleChecked = (checked: CheckedState) => {
    if (checked === true) {
      setChecked(true)
    } else {
      setChecked(false)
    }
  }

  return (
    <>
      <Checkbox className="h-10" checked={checked} onCheckedChange={handleChecked} />

      <FieldGroup>
        <FieldLabel>
          <Field orientation="horizontal">
            <Checkbox name="legalNoticeAccepted" id="legalNoticeAccepted" />
            <FieldContent className="col-span-4">
              <FieldTitle>{"legal-notice-accepted"}</FieldTitle>
              <FieldDescription>{"legal-notice-text"}</FieldDescription>
            </FieldContent>
          </Field>
        </FieldLabel>
      </FieldGroup>
    </>
  )
}

// Example of coerceToBoolean function:

export function coerceToBoolean(v: boolean | string | number | undefined | null | FormDataEntryValue) {
  if (customPGTruthyVals.includes(String(v).trim().toLowerCase())) {
    return true
  }
  return false
}
export const customPGTruthyVals = ["true", "yes", "on", "checked", "y", "t", "1"]

export { CheckboxInput }
