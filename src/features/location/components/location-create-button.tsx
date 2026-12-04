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
import { createLocation } from "@/features/location/actions/create-location"

type LocationCreateButtonProps = {
  organizationId: string
}

const LocationCreateButton = ({ organizationId }: LocationCreateButtonProps) => {
  const t = useTranslations("LocationCreateButton")
  const [open, setOpen] = useState(false)

  const [actionState, action] = useActionState(createLocation.bind(null, organizationId), EMPTY_ACTION_STATE)

  const handleClose = () => {
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <LucidePlus className="w-4 h-4" />
          {t("create-location")}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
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
            <Label htmlFor="shortName" className="text-left">
              {t("short-name")}
            </Label>
            <div className="grid grid-cols-4 items-center gap-4">
              <Input name="shortName" id="shortName" className="col-span-4" />
            </div>
            <div className="grid grid-cols-4 items-center gap-2">
              <div className="col-span-4">
                <FieldError actionState={actionState} name="shortName" />
              </div>
            </div>
            <Label htmlFor="address" className="text-left">
              {t("address")}
            </Label>
            <div className="grid grid-cols-4 items-center gap-2">
              <Input name="address" id="address" className="col-span-4" />
              <div className="grid grid-cols-4 items-center gap-4">
                <div className="col-span-4">
                  <FieldError actionState={actionState} name="address" />
                </div>
              </div>
            </div>
            <Label htmlFor="room" className="text-left">
              {t("room")}
            </Label>
            <div className="grid grid-cols-4 items-center gap-2">
              <Input name="room" id="room" className="col-span-4" />
              <div className="grid grid-cols-4 items-center gap-4">
                <div className="col-span-4">
                  <FieldError actionState={actionState} name="room" />
                </div>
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

export { LocationCreateButton }
