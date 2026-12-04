import { LucideUndo2 } from "lucide-react"
import { notFound } from "next/navigation"
import { getTranslations } from "next-intl/server"
import { Suspense } from "react"
import { ErrorBoundary } from "react-error-boundary"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { Heading } from "@/components/heading"
import { Placeholder } from "@/components/placeholder"
import { Spinner } from "@/components/spinner"
import { buttonVariants } from "@/components/ui/button"
import { getAuth } from "@/features/auth/actions/get-auth"
import { CourseItem } from "@/features/course/components/course-item"
import { getCourseInfo } from "@/features/course/queries/get-course-info"
import { Link } from "@/i18n/navigation"
import { homePath, slotsPath } from "@/paths"

type CourseInfoPageProps = {
  params: Promise<{
    courseId: string
  }>
}

const CourseInfoPage = async ({ params }: CourseInfoPageProps) => {
  const t = await getTranslations("CourseInfoPage")
  const { user } = await getAuth()
  const { courseId } = await params
  const course = await getCourseInfo(courseId)

  if (!course) {
    notFound()
  }
  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Breadcrumbs
        breadcrumbs={[{ title: t("slots"), href: !!user ? homePath() : slotsPath() }, { title: course.title }]}
      />

      <Heading title={t("title")} description={t("description")} />

      <ErrorBoundary fallback={<Placeholder label={t("something-went-wrong")} />}>
        <Suspense fallback={<Spinner />}>
          <div className="flex justify-center animate-fade-from-top">
            <CourseItem course={course} isDetail={true} />
          </div>
          <div className="flex justify-end gap-x-2">
            <Link href={user ? slotsPath() : homePath()} className={buttonVariants({ variant: "ghost" })}>
              <div className="text-base md:text-sm text-muted-foreground">
                <LucideUndo2 />
                <h1 className="font-semibold">back</h1>
              </div>
            </Link>
          </div>
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}

export default CourseInfoPage
