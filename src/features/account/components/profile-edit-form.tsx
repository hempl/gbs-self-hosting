"use client"

import { User } from "@prisma/client"
import { useTranslations } from "next-intl"
import { useActionState } from "react"
import { FieldError } from "@/components/form/field-error"
import { Form } from "@/components/form/form"
import { SubmitButton } from "@/components/form/submit-button"
import { EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state"
import { Input } from "@/components/ui/input"
import { LabelMandatory } from "@/components/ui/label-mandatory"
import { updateProfile } from "../actions/update-profile"
// TODO import { getOrganization } from "../queries/get-organization"

type ProfileEditFormProps = {
  userProfile: User
}

const ProfileEditForm = ({ userProfile }: ProfileEditFormProps) => {
  const t = useTranslations("ProfileEditForm")
  const [actionState, action] = useActionState(updateProfile.bind(null, userProfile), EMPTY_ACTION_STATE)

  return (
    <Form action={action} actionState={actionState}>
      <LabelMandatory htmlFor="username">{t("username")}</LabelMandatory>
      <Input name="username" defaultValue={(actionState.payload?.get("username") as string) ?? userProfile.username} />
      <FieldError actionState={actionState} name="username" />

      <SubmitButton label={t("edit")} />
    </Form>
  )
}

export { ProfileEditForm }
