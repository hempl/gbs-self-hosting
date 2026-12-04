// This GenerateSlotsExamplePage has been worked on for weeks in order
// to get it rendered on mobile and desktop - labtop right. It still is faulty
// on mobile and I don't know the reason why.
// I leave it here, because I don't want to start from scratch again, if needed.

import { getTranslations } from "next-intl/server"
import { SearchParams } from "nuqs"
import { Suspense } from "react"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { CardCompact } from "@/components/card-compact"
import { toActionState } from "@/components/form/utils/to-action-state"
import { Spinner } from "@/components/spinner"
import { getAuth } from "@/features/auth/actions/get-auth"
import { getCourse } from "@/features/course/queries/get-course"
import { getInstructors, InstructorDTO } from "@/features/instructor/queries/get-instructors"
import { getLocations, LocationDTO } from "@/features/location/queries/get-locations"
import { getActiveOrganization } from "@/features/organization/queries/get-active-organization"
import { SlotList } from "@/features/slot/components/slots/slot-list"
import { searchParamsCache } from "@/features/slot/search-params"
import { coursePlanPath, planCoursesPath } from "@/paths"
import notFound from "../../not-found"
import { GenerateSlotsTabs } from "../_navigation/tabs"
import { ExampleForm } from "./example-form"

type GenerateSlotsExamplePageProps = {
  params: Promise<{
    courseId: string
  }>
  searchParams: Promise<SearchParams>
}

const GenerateSlotsExamplePage = async ({ params, searchParams }: GenerateSlotsExamplePageProps) => {
  await getAuth()
  const t = await getTranslations("GenerateSlotsExamplePage")
  const { courseId } = await params
  const course = await getCourse(courseId)

  if (!course) {
    notFound()
    return
  }

  const activeOrganization = await getActiveOrganization()
  if (!activeOrganization) {
    toActionState("ERROR", t("ERROR-organization-not-found"))
    return <></>
  }
  const instructors: InstructorDTO[] = await getInstructors(activeOrganization.id)
  const locations: LocationDTO[] = await getLocations(activeOrganization.id)

  return (
    <div className="w-full flex flex-col items-center">
      <div className="max-w-105 flex flex-col justify-center animate-fade-from-top gap-y-4">
        <div className="flex flex-col gap-y-4 items-start">
          <Breadcrumbs
            breadcrumbs={[
              { title: t("courses"), href: planCoursesPath() },
              { title: course.title, href: coursePlanPath(course.id) },
              { title: t("create-slots") },
            ]}
          />

          {/* <Heading title={t("title")} description={t("description")} /> */}
          <GenerateSlotsTabs courseId={course.id} />
        </div>
        {/* <ErrorBoundary fallback={<Placeholder label={t("something-went-wrong")} />}> */}
        {/* <Separator /> */}
        <div className="flex flex-col gap-y-4 max-w-105">
          <CardCompact
            title={course.title}
            description={t("description_2")}
            className="w-full max-w-105"
            content={<ExampleForm courseId={course.id} instructors={instructors} locations={locations} />}
          />
        </div>

        <div className="w-full flex flex-col gap-y-4 max-w-105">
          <Suspense fallback={<Spinner />}>
            <SlotList
              courseId={course.id}
              searchParams={await searchParamsCache.parse(searchParams)}
              showSlotsFromPast={false}
            />
          </Suspense>
          {/* </ErrorBoundary> */}
        </div>
      </div>
    </div>
  )
}

export default GenerateSlotsExamplePage
