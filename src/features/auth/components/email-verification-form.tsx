"use client"

import { useTranslations } from "next-intl"
import { useActionState } from "react"
import { ParsedSearchParams } from "@/app/[locale]/(gaa)/book-slot/_nuqs/search-params"
import { FieldError } from "@/components/form/field-error"
import { Form } from "@/components/form/form"
import { SubmitButton } from "@/components/form/submit-button"
import { EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { emailVerification } from "../actions/email-verification"

type EmailVerificationFormProps = {
  searchParams: ParsedSearchParams
}
const EmailVerificationForm = ({ searchParams }: EmailVerificationFormProps) => {
  const t = useTranslations("EmailVerificationForm")
  const [actionState, action] = useActionState(emailVerification, EMPTY_ACTION_STATE)
  return (
    <Form action={action} actionState={actionState}>
      <InputOTP
        maxLength={8}
        name="code"
        // placeholder="Code"
        // defaultValue={actionState.payload?.get("code") as string}
        // value={value} onChange={(value) => setValue(value)}
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
          <InputOTPSlot index={6} />
          <InputOTPSlot index={7} />
        </InputOTPGroup>
      </InputOTP>
      <FieldError actionState={actionState} name="code" />

      <input type="hidden" name="slotId" value={searchParams.slotId} />
      <SubmitButton label={t("verify-email")} />
    </Form>
  )
}

export { EmailVerificationForm }
