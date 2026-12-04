import clsx from "clsx"
import { notFound } from "next/navigation"
import { getTranslations } from "next-intl/server"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { CourseUpsertForm } from "@/features/course/components/course-upsert-form"
import { COURSE_ICONS } from "@/features/course/constants"
// import { COURSE_ICONS } from "@/features/course/constants"
import { getCourse } from "@/features/course/queries/get-course"
import { coursePlanPath, planCoursesPath } from "@/paths"

type CourseEditPageProps = {
  params: Promise<{
    courseId: string
  }>
}

const CourseEditPage = async ({ params }: CourseEditPageProps) => {
  const t = await getTranslations("CourseEditPage")
  const { courseId } = await params
  const course = await getCourse(courseId)

  const isCourseFound = !!course

  if (!isCourseFound) {
    notFound()
  }
  const isDetail = true

  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Breadcrumbs
        breadcrumbs={[
          { title: t("breadcrumps-courses"), href: planCoursesPath() },
          { title: course.title, href: coursePlanPath(course.id) },
          { title: "Edit" },
        ]}
      />

      <Separator />
      <div className="flex justify-center animate-fade-from-top">
        <div className={clsx("w-full flex flex-col gap-y-4", { "max-w-145": isDetail, "max-w-105": !isDetail })}>
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="flex gap-2">
                <span>{COURSE_ICONS[course.status]}</span>
                <span className="text-lg font-semibold">{course.title}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CourseUpsertForm course={course} />
            </CardContent>
            <CardFooter className="flex justify-between"></CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default CourseEditPage
