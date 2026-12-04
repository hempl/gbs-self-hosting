"use client"

import { Booking } from "@prisma/client"
import { useTranslations } from "next-intl"
import { useActionState } from "react"
import { FieldError } from "@/components/form/field-error"
import { Form } from "@/components/form/form"
import { SubmitButton } from "@/components/form/submit-button"
import { EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state"
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel, FieldTitle } from "@/components/ui/field"
import { Textarea } from "@/components/ui/textarea"
import { fromBookedToCancelledState } from "../actions/from-booked-to-cancelled-state"

type MyBookingCancelFormProps = {
  booking: Booking
}
const MyBookingCancelForm = ({ booking }: MyBookingCancelFormProps) => {
  const t = useTranslations("MyBookingCancelForm")

  const [actionState, action] = useActionState(fromBookedToCancelledState.bind(null, booking.id), EMPTY_ACTION_STATE)

  return (
    <Form action={action} actionState={actionState}>
      <div className="gap-2 space-y-2">
        <FieldGroup>
          <FieldLabel>
            <Field className="bg-background01 rounded-md" orientation="vertical">
              <FieldContent className="col-span-4">
                <FieldTitle>{t("cancel-reason")}</FieldTitle>
                <FieldDescription>{t("cancel-reason-description")}</FieldDescription>
              </FieldContent>
              <Textarea
                name="cancelReason"
                id="cancelReason"
                defaultValue={booking.cancelReason ? booking.cancelReason : ""}
              />
            </Field>
          </FieldLabel>
        </FieldGroup>

        <div className="gap-2">
          <FieldError actionState={actionState} name="cancelReason" />
        </div>
      </div>

      <SubmitButton label={t("cancel")} />
    </Form>
  )
}

export { MyBookingCancelForm }
