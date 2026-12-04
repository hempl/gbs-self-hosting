"use client"

import { Location } from "@prisma/client"
import { useTranslations } from "next-intl"
import { useActionState } from "react"
import { FieldError } from "@/components/form/field-error"
import { Form } from "@/components/form/form"
import { SubmitButton } from "@/components/form/submit-button"
import { EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { LabelMandatory } from "@/components/ui/label-mandatory"
import { updateLocation } from "../actions/update-location"

type LocationEditFormProps = {
  organizationId: string
  location: Location
}

const LocationEditForm = ({ organizationId, location }: LocationEditFormProps) => {
  const t = useTranslations("LocationEditForm")
  const [actionState, action] = useActionState(updateLocation.bind(null, organizationId, location), EMPTY_ACTION_STATE)

  return (
    <Form action={action} actionState={actionState}>
      <LabelMandatory htmlFor="shortName">{t("short-name")}</LabelMandatory>
      <Input name="shortName" defaultValue={(actionState.payload?.get("shortName") as string) ?? location.shortName} />
      <FieldError actionState={actionState} name="shortName" />

      <Label htmlFor="address">{t("address")}</Label>
      <Input name="address" defaultValue={(actionState.payload?.get("longName") as string) ?? location.address} />
      <FieldError actionState={actionState} name="address" />

      <Label htmlFor="room">{t("room")}</Label>
      <Input name="room" defaultValue={(actionState.payload?.get("room") as string) ?? location.room} />
      <FieldError actionState={actionState} name="room" />

      <SubmitButton label={t("edit")} />
    </Form>
  )
}

export { LocationEditForm }
