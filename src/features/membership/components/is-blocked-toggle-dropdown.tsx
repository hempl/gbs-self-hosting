"use client"

import { BanIcon, ThumbsUp } from "lucide-react"
import { useActionState } from "react"
import { Form } from "@/components/form/form"
import { SubmitButton } from "@/components/form/submit-button"
import { EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state"
import * as membershipService from "../service"

type IsBlockedToggleDropdownProps = {
  userId: string
  organizationId: string
  isBlockedValue: boolean
}

const IsBlockedToggleDropdown = ({ userId, organizationId, isBlockedValue }: IsBlockedToggleDropdownProps) => {
  const [actionState, action] = useActionState(
    membershipService.toggleIsBlocked.bind(null, {
      userId,
      organizationId,
    }),
    EMPTY_ACTION_STATE,
  )

  return (
    <Form action={action} actionState={actionState}>
      <SubmitButton
        icon={isBlockedValue ? <BanIcon /> : <ThumbsUp />}
        size="icon"
        variant={isBlockedValue ? "destructive" : "default"}
      />
    </Form>
  )
}

export { IsBlockedToggleDropdown }
