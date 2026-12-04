import { getTranslations } from "next-intl/server"
import { SearchParams } from "nuqs"
import { Suspense } from "react"
import { ErrorBoundary } from "react-error-boundary"
import { CardCompact } from "@/components/card-compact"
import { Heading } from "@/components/heading"
import { Placeholder } from "@/components/placeholder"
import { Spinner } from "@/components/spinner"
import { getAuth } from "@/features/auth/actions/get-auth"
import { CourseList } from "@/features/course/components/course-list"
import { CourseUpsertForm } from "@/features/course/components/course-upsert-form"
import { searchParamsCache } from "@/features/course/search-params"

type PlanCoursesPageProps = {
  searchParams: Promise<SearchParams>
}

const PlanCoursesPage = async ({ searchParams }: PlanCoursesPageProps) => {
  await getAuth()
  const t = await getTranslations("PlanCoursesPage")
  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Heading title={t("title")} description={t("description")} />

      <ErrorBoundary fallback={<Placeholder label={t("something-went-wrong")} />}>
        <CardCompact
          title={t("card-create-course-title")}
          description={t("card-create-course-description")}
          className="w-full max-w-105 self-center"
          content={<CourseUpsertForm />}
        />

        <Suspense fallback={<Spinner />}>
          <CourseList isDetail={false} searchParams={await searchParamsCache.parse(searchParams)} />
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}

export default PlanCoursesPage
