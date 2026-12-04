import { getTranslations } from "next-intl/server"
import { Suspense } from "react"
import { CardCompact } from "@/components/card-compact"
import { toActionState } from "@/components/form/utils/to-action-state"
import { Heading } from "@/components/heading"
import { Spinner } from "@/components/spinner"
import { InstructorEditForm } from "@/features/instructor/components/instructor-edit-form"
import { getInstructor } from "@/features/instructor/queries/get-instructor"

type InstructorEditPageParams = {
  params: Promise<{
    organizationId: string
    instructorId: string
  }>
}

const InstructorEditPage = async ({ params }: InstructorEditPageParams) => {
  const t = await getTranslations("InstructorEditPage")
  const { organizationId, instructorId } = await params
  const instructor = await getInstructor(instructorId)

  if (!instructor) {
    toActionState("ERROR", t("ERROR-instructor-not-found"))
    return <></>
  }

  return (
    <div className="flex1 flex flex-col gap-y-8">
      <Heading title={t("title")} description={t("description")} />

      <Suspense fallback={<Spinner />}>
        <div className="flex1 flex flex-col justify-center items-center">
          <CardCompact
            title={t("card-title")}
            description={t("card-description")}
            className="w-full max-w-105 animate-fade-from-top"
            content={<InstructorEditForm organizationId={organizationId} instructor={instructor} />}
          />
        </div>
      </Suspense>
    </div>
  )
}

export default InstructorEditPage
