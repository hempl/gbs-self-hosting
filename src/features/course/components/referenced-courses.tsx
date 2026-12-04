import { LucideArrowUpRightFromSquare } from "lucide-react"
import Link from "next/link"
import { CardCompact } from "@/components/card-compact"
import { coursePlanPath } from "@/paths"
import { getReferencedCourses } from "../queries/get-referenced-courses"

type ReferencedCoursesProps = {
  courseId: string
}

const ReferencedCourses = async ({ courseId }: ReferencedCoursesProps) => {
  const referencedCourses = await getReferencedCourses(courseId)

  if (!referencedCourses.length) return null

  return (
    <CardCompact
      title="Referenced Courses"
      description="Courses that have been referenced in Slots"
      content={
        <div className="mx-2 mb-4">
          {referencedCourses.map((referencedCourse) => {
            return (
              <div key={referencedCourse.id}>
                <Link className="flex gap-x-2 items-center text-sm" href={coursePlanPath(referencedCourse.id)}>
                  <LucideArrowUpRightFromSquare className="h-4 w-4" />
                  {referencedCourse.title}
                </Link>
              </div>
            )
          })}
        </div>
      }
    />
  )
}

export { ReferencedCourses }
