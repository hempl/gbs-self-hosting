import { getTranslations } from "next-intl/server"
import { SearchParams } from "nuqs"
import { Suspense } from "react"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { CardCompact } from "@/components/card-compact"
import { toActionState } from "@/components/form/utils/to-action-state"
import { Spinner } from "@/components/spinner"
import { Separator } from "@/components/ui/separator"
import { getCourse } from "@/features/course/queries/get-course"
import { getInstructors, InstructorDTO } from "@/features/instructor/queries/get-instructors"
import { getLocations, LocationDTO } from "@/features/location/queries/get-locations"
import { getActiveOrganization } from "@/features/organization/queries/get-active-organization"
import { CreateWeeklySlotsForm } from "@/features/slot/components/create-weekly-slots-form"
import { SlotList } from "@/features/slot/components/slots/slot-list"
import { searchParamsCache } from "@/features/slot/search-params"
import { coursePlanPath, planCoursesPath } from "@/paths"
import notFound from "../../not-found"
import { GenerateSlotsTabs } from "../_navigation/tabs"

type GenerateSlotsWeeklyPageProps = {
  params: Promise<{
    courseId: string
  }>
  searchParams: Promise<SearchParams>
}
const GenerateSlotsWeeklyPage = async ({ params, searchParams }: GenerateSlotsWeeklyPageProps) => {
  const t = await getTranslations("GenerateSlotsWeeklyPage")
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
    <div className="flex-1 flex flex-col gap-y-4">
      <Breadcrumbs
        breadcrumbs={[
          { title: t("courses"), href: planCoursesPath() },
          { title: course.title, href: coursePlanPath(course.id) },
          { title: t("create-slots") },
        ]}
      />

      {/* <Heading title={t("title")} description={t("description")} /> */}

      <GenerateSlotsTabs courseId={course.id} />

      {/* <ErrorBoundary fallback={<Placeholder label={t("something-went-wrong")} />}> */}
      <Separator />
      <div className="flex flex-col justify-center items-center animate-fade-from-top gap-y-4">
        <div className="w-full flex flex-col gap-y-4 max-w-105">
          <CardCompact
            title={course.title}
            description={t("description_2")}
            className="w-full max-w-105"
            content={<CreateWeeklySlotsForm courseId={course.id} instructors={instructors} locations={locations} />}
          />
        </div>
        <div className="w-full flex flex-col gap-y-4 max-w-105">
          <Suspense fallback={<Spinner />}>
            <SlotList
              courseId={course.id}
              searchParams={await searchParamsCache.parse(searchParams)}
              showSlotsFromPast={false}
              planerBookingInfoFlag={true}
            />
          </Suspense>
        </div>
        {/* </ErrorBoundary> */}
      </div>
    </div>
  )
}

export default GenerateSlotsWeeklyPage
