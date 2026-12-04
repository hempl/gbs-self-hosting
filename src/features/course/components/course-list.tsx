import { getTranslations } from "next-intl/server"
import { Placeholder } from "@/components/placeholder"
import { CourseItem } from "@/features/course/components/course-item"
import { getCourses } from "@/features/course/queries/get-courses"
import { ParsedSearchParams } from "../search-params"
import { CoursePagination } from "./course-pagination"
import { CourseSearchInput } from "./course-search-input"
import { CourseSortSelect } from "./course-sort-select"

type CourseListProps = {
  byOrganization?: boolean
  isDetail: boolean
  searchParams: ParsedSearchParams
}

const CourseList = async ({ isDetail, byOrganization = true, searchParams }: CourseListProps) => {
  const t = await getTranslations("CourseList")
  const { list: courses, metadata: courseMetadata } = await getCourses(byOrganization, searchParams)
  return (
    <div className="flex flex-1 flex-col items-center gap-y-4 animate-fade-from-top">
      <div className="w-full max-w-105 flex gap-x-2">
        <CourseSearchInput placeholder={t("PLACEHOLDER-Search-courses")} />
        <CourseSortSelect
          options={[
            { label: t("newest"), sortKey: "createdAt", sortValue: "desc" },
            { label: t("oldest"), sortKey: "createdAt", sortValue: "asc" },
          ]}
        />
      </div>

      <div className="w-full max-w-105 flex-1 flex flex-col gap-y-4">
        {courses.length ? (
          courses.map(async (course) => {
            // const paginatedSlots = await getSlots(course.id)

            return (
              <div key={course.id} className="flex justify-center animate-fade-from-top">
                <CourseItem course={course} isDetail={isDetail} />
              </div>
            )
          })
        ) : (
          <Placeholder label={t("no-courses-found")} />
        )}
      </div>

      <div className="w-full max-w-105">
        <CoursePagination paginatedCourseMetadata={courseMetadata} />
      </div>
    </div>
  )
}

export { CourseList }
