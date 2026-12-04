"use client"

import { Instructor } from "@prisma/client"
import { useTranslations } from "next-intl"
import { useActionState } from "react"
import { FieldError } from "@/components/form/field-error"
import { Form } from "@/components/form/form"
import { SubmitButton } from "@/components/form/submit-button"
import { EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { LabelMandatory } from "@/components/ui/label-mandatory"
import { updateInstructor } from "../actions/update-instructor"

type InstructorEditFormProps = {
  organizationId: string
  instructor: Instructor
}

const InstructorEditForm = ({ organizationId, instructor }: InstructorEditFormProps) => {
  const t = useTranslations("InstructorEditForm")
  const [actionState, action] = useActionState(
    updateInstructor.bind(null, organizationId, instructor),
    EMPTY_ACTION_STATE,
  )

  return (
    <Form action={action} actionState={actionState}>
      <LabelMandatory htmlFor="nickName">{t("nick-name")}</LabelMandatory>
      <Input name="nickName" defaultValue={(actionState.payload?.get("nickName") as string) ?? instructor.nickName} />
      <FieldError actionState={actionState} name="nickName" />

      <Label htmlFor="longName">{t("long-name")}</Label>
      <Input name="longName" defaultValue={(actionState.payload?.get("longName") as string) ?? instructor.longName} />
      <FieldError actionState={actionState} name="longName" />

      <SubmitButton label={t("edit")} />
    </Form>
  )
}

export { InstructorEditForm }
