import { notFound } from "next/navigation"
import { getTranslations } from "next-intl/server"
import { Suspense } from "react"
import { ErrorBoundary } from "react-error-boundary"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { Heading } from "@/components/heading"
import { Placeholder } from "@/components/placeholder"
import { Spinner } from "@/components/spinner"
import { CourseItem } from "@/features/course/components/course-item"
import { getCourse } from "@/features/course/queries/get-course"
import { planCoursesPath } from "@/paths"

type PlanCoursePageProps = {
  params: Promise<{
    courseId: string
  }>
}

const PlanCoursePage = async ({ params }: PlanCoursePageProps) => {
  const t = await getTranslations("PlanCoursePage")
  const { courseId } = await params
  const coursePromise = getCourse(courseId)

  const course = await coursePromise

  if (!course) {
    notFound()
  }
  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Breadcrumbs breadcrumbs={[{ title: t("courses"), href: planCoursesPath() }, { title: course.title }]} />

      <Heading title={t("title")} description={t("description")} />

      <ErrorBoundary fallback={<Placeholder label={t("something-went-wrong")} />}>
        <Suspense fallback={<Spinner />}>
          <div className="flex justify-center animate-fade-from-top">
            <CourseItem course={course} isDetail={true} isWide={true} />
          </div>
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}

export default PlanCoursePage
