import { LucideArrowUpRightFromSquare } from "lucide-react"
import Link from "next/link"
import { CardCompact } from "@/components/card-compact"
import { coursePlanPath } from "@/paths"
import { getReferencingCourses } from "../queries/get-referencing-courses"

type ReferencingCoursesProps = {
  courseId: string
}

const ReferencingCourses = async ({ courseId }: ReferencingCoursesProps) => {
  const referencingCourses = await getReferencingCourses(courseId)

  if (!referencingCourses.length) return null

  return (
    <CardCompact
      title="Referencing Courses"
      description="Courses that have been referencing in slots"
      content={
        <div className="mx-2 mb-4">
          {referencingCourses.map((referencingCourse) => {
            return (
              <div key={referencingCourse.id}>
                <Link className="flex gap-x-2 items-center text-sm" href={coursePlanPath(referencingCourse.id)}>
                  <LucideArrowUpRightFromSquare className="h-4 w-4" />
                  {referencingCourse.title}
                </Link>
              </div>
            )
          })}
        </div>
      }
    />
  )
}

export { ReferencingCourses }
