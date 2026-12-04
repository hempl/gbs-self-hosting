"use client"

import { Organization } from "@prisma/client"
import { useTranslations } from "next-intl"
import { useActionState } from "react"
import { FieldError } from "@/components/form/field-error"
import { Form } from "@/components/form/form"
import { SubmitButton } from "@/components/form/submit-button"
import { EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state"
import { Input } from "@/components/ui/input"
import { updateOrganization } from "../actions/update-organization"
// TODO import { getOrganization } from "../queries/get-organization"

type OrganizationEditFormProps = {
  organization: Organization
}

const OrganizationEditForm = ({ organization }: OrganizationEditFormProps) => {
  const t = useTranslations("OrganizationEditForm")
  const [actionState, action] = useActionState(updateOrganization.bind(null, organization), EMPTY_ACTION_STATE)

  return (
    <Form action={action} actionState={actionState}>
      <Input name="name" defaultValue={(actionState.payload?.get("name") as string) ?? organization.name} />
      <FieldError actionState={actionState} name="name" />

      <SubmitButton label={t("edit")} />
    </Form>
  )
}

export { OrganizationEditForm }
