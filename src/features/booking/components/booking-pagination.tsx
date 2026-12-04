"use client"

import { useQueryState, useQueryStates } from "nuqs"
import { useEffect, useRef } from "react"
import { Pagination } from "@/components/pagination/pagination"
import { PaginatedData } from "@/types/pagination"
import { paginationOptions, paginationParser, searchParser } from "../search-params"

type BookingMetadata = {
  count: number
  hasNextPage: boolean
}

type BookingPaginationProps = {
  paginatedBookingMetadata: PaginatedData<BookingMetadata>["metadata"]
}

const BookingPagination = ({ paginatedBookingMetadata }: BookingPaginationProps) => {
  const [pagination, setPagination] = useQueryStates(paginationParser, paginationOptions)

  const [search] = useQueryState("search", searchParser)
  const prevSearch = useRef(search)

  useEffect(() => {
    if (search === prevSearch.current) return
    prevSearch.current = search

    setPagination({ ...pagination, page: 0 })
  }, [search, pagination, setPagination])

  return (
    <Pagination pagination={pagination} onPagination={setPagination} paginatedMetadata={paginatedBookingMetadata} />
  )
}

export { BookingPagination }
