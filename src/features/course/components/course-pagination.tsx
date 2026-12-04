"use client"

import { useQueryState, useQueryStates } from "nuqs"
import { useEffect, useRef } from "react"
import { Pagination } from "@/components/pagination/pagination"
import { PaginatedData } from "@/types/pagination"
import { paginationOptions, paginationParser, searchParser } from "../search-params"

type CourseMetadata = {
  count: number
  hasNextPage: boolean
}

type CoursePaginationProps = {
  paginatedCourseMetadata: PaginatedData<CourseMetadata>["metadata"]
}

const CoursePagination = ({ paginatedCourseMetadata }: CoursePaginationProps) => {
  const [pagination, setPagination] = useQueryStates(paginationParser, paginationOptions)

  const [search] = useQueryState("search", searchParser)
  const prevSearch = useRef(search)

  useEffect(() => {
    if (search === prevSearch.current) return
    prevSearch.current = search

    setPagination({ ...pagination, page: 0 })
  }, [pagination, search, setPagination])

  return <Pagination pagination={pagination} onPagination={setPagination} paginatedMetadata={paginatedCourseMetadata} />
}

export { CoursePagination }
