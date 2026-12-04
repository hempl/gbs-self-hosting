"use client"

import { Course, CourseStatus } from "@prisma/client"
import { useTranslations } from "next-intl"
import { useActionState, useState } from "react"
import { FieldError } from "@/components/form/field-error"
import { Form } from "@/components/form/form"
import { SubmitButton } from "@/components/form/submit-button"
import { EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state"
import { SelectInput, SelectItem } from "@/components/select-input"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { LabelMandatory } from "@/components/ui/label-mandatory"
import { Textarea } from "@/components/ui/textarea"
import { upsertCourse } from "@/features/course/actions/upsert-course"
import { COURSE_STATUS_LABELS } from "../constants"

type CourseUpsertFormProps = {
  course?: Course
}

const CourseUpsertForm = ({ course }: CourseUpsertFormProps) => {
  const t = useTranslations("CourseUpsertForm")
  const [actionState, action] = useActionState(upsertCourse.bind(null, course?.id), EMPTY_ACTION_STATE)

  const courseStatusItems: SelectItem[] = (Object.keys(COURSE_STATUS_LABELS) as Array<CourseStatus>).map((key) => {
    return {
      value: key,
      label: t(COURSE_STATUS_LABELS[key]),
    }
  })

  const [status, setStatus] = useState<CourseStatus>(course && course.status ? course.status : "ACTIVE")

  const onStatusChange = (status: string) => {
    setStatus(status as CourseStatus)
  }

  return (
    <div>
      <Form action={action} actionState={actionState}>
        <LabelMandatory htmlFor="title">{t("label-title")}</LabelMandatory>
        <Input
          id="title"
          name="title"
          type="text"
          defaultValue={(actionState.payload?.get("title") as string) ?? course?.title}
        />
        <FieldError actionState={actionState} name="title" />

        <LabelMandatory htmlFor="content">{t("label-content")}</LabelMandatory>
        <Textarea
          id="content"
          name="content"
          defaultValue={(actionState.payload?.get("content") as string) ?? course?.content}
          rows={3}
        />
        <FieldError actionState={actionState} name="content" />

        <Label htmlFor="description">{t("label-description")}</Label>
        <Textarea
          id="description"
          name="description"
          placeholder={t("placeholder-description")}
          defaultValue={(actionState.payload?.get("description") as string) ?? course?.description}
          rows={3}
        />
        <FieldError actionState={actionState} name="description" />

        {course && course.status === "ARCHIVED" ? (
          <>
            <Label htmlFor="status">{t("label-course-status")}</Label>

            <SelectInput
              id="status"
              name="status"
              items={courseStatusItems}
              value={status}
              onValueChange={onStatusChange}
            />
            <FieldError actionState={actionState} name="status" />
          </>
        ) : null}

        <SubmitButton label={course ? t("submit-edit") : t("submit-create")} />
      </Form>
    </div>
  )
}

export { CourseUpsertForm }
