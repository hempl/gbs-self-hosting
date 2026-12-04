"use client"

import { format } from "date-fns"
import { useLocale, useTranslations } from "next-intl"
import { useActionState } from "react"
import { FieldError } from "@/components/form/field-error"
import { Form } from "@/components/form/form"
import { SubmitButton } from "@/components/form/submit-button"
import { EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel, FieldTitle } from "@/components/ui/field"
import { Textarea } from "@/components/ui/textarea"
import { getLocaleObjByLocaleStr } from "@/lib/date-fns"
import { deleteAndCancelSlot } from "../actions/delete-and-cancel-slot"
import { SlotWithMetadata } from "../types"
// import { fromBookedToCancelledByStudioState } from "@/features/booking/actions/from-booked-to-cancelled-by-studio-state"

type SlotDeleteAndCancelFormProps = {
  slot: SlotWithMetadata
}
const SlotDeleteAndCancelForm = ({ slot }: SlotDeleteAndCancelFormProps) => {
  const t = useTranslations("SlotDeleteAndCancelForm")
  const localeStr = useLocale()
  const locale = getLocaleObjByLocaleStr(localeStr)

  const [actionState, action] = useActionState(deleteAndCancelSlot.bind(null, slot.id), EMPTY_ACTION_STATE)

  return (
    <Form action={action} actionState={actionState}>
      <div className="font-semibold md:text-sm">
        <div className="flex">
          <span className="">{slot.course.title}</span>
        </div>

        <div className="flex justify-between mb-2">
          {format(slot.occurDate ? slot.occurDate : "", "EEEE', 'PPp", { locale })}
        </div>
      </div>
      <div className="gap-2 space-y-2">
        <FieldGroup>
          <FieldLabel>
            <Field className="bg-background01 rounded-md" orientation="vertical">
              <FieldContent className="col-span-4">
                <FieldTitle>{t("cancel-reason") + "*"}</FieldTitle>
                <FieldDescription>{t("cancel-reason-description")}</FieldDescription>
              </FieldContent>
              <Textarea name="cancelReason" id="cancelReason" defaultValue={""} />
            </Field>
          </FieldLabel>
        </FieldGroup>

        <div className="gap-2">
          <FieldError actionState={actionState} name="cancelReason" />
        </div>
      </div>
      <div className="gap-2 space-y-2">
        <FieldGroup>
          <FieldLabel>
            <Field className="bg-background01 rounded-md" orientation="horizontal">
              <Checkbox name="messageToBookers" id="messageToBookers" />
              <FieldContent className="col-span-4">
                <FieldTitle>{t("message-to-bookers")}</FieldTitle>
                <FieldDescription>{t("message-to-bookers-text")}</FieldDescription>
              </FieldContent>
            </Field>
          </FieldLabel>
        </FieldGroup>

        <div className="gap-2">
          <FieldError actionState={actionState} name="messageToBookers" />
        </div>
      </div>

      <SubmitButton label={t("cancel-and-delete")} />
    </Form>
  )
}

export { SlotDeleteAndCancelForm }
