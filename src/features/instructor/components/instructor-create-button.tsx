"use client"

import { LucidePlus } from "lucide-react"
import { useTranslations } from "next-intl"
import { useActionState, useState } from "react"
import { FieldError } from "@/components/form/field-error"
import { Form } from "@/components/form/form"
import { SubmitButton } from "@/components/form/submit-button"
import { EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { LabelMandatory } from "@/components/ui/label-mandatory"
import { createInstructor } from "@/features/instructor/actions/create-instructor"

type InstructorCreateButtonProps = {
  organizationId: string
}

const InstructorCreateButton = ({ organizationId }: InstructorCreateButtonProps) => {
  const t = useTranslations("InstructorCreateButton")
  const [open, setOpen] = useState(false)

  const [actionState, action] = useActionState(createInstructor.bind(null, organizationId), EMPTY_ACTION_STATE)

  const handleClose = () => {
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <LucidePlus className="w-4 h-4" />
          {t("create-instructor")}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader className="text-left">
          <DialogTitle>{t("title")}</DialogTitle>
          <DialogDescription>{t("description")}</DialogDescription>
        </DialogHeader>
        <Form
          action={action}
          actionState={actionState}
          onSuccess={handleClose}
          toast-options={{
            duration: Infinity,
            closeButton: true,
          }}
        >
          <div className="grid gap-2 py-2">
            <LabelMandatory htmlFor="nickName" className="text-left">
              {t("nick-name")}
            </LabelMandatory>
            <div className="grid grid-cols-4 items-center gap-4">
              <Input name="nickName" id="nickName" className="col-span-4" />
            </div>
            <div className="grid grid-cols-4 items-center gap-2">
              <div className="col-span-4">
                <FieldError actionState={actionState} name="nickName" />
              </div>
            </div>
            <Label htmlFor="longName" className="text-left">
              {t("long-name")}
            </Label>
            <div className="grid grid-cols-4 items-center gap-2">
              <Input name="longName" id="longName" className="col-span-4" />
              <div className="col-span-4">
                <FieldError actionState={actionState} name="longName" />
              </div>
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={handleClose}>
              {t("cancel")}
            </Button>
            <SubmitButton label={t("create")} />
          </DialogFooter>
        </Form>
      </DialogContent>
    </Dialog>
  )
}

export { InstructorCreateButton }
