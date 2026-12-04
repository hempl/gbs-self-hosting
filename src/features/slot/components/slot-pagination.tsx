"use client"

import { useQueryState, useQueryStates } from "nuqs"
import { useEffect, useRef } from "react"
import { Pagination } from "@/components/pagination/pagination"
import { paginationOptions, paginationParser, searchParser } from "@/features/slot/search-params"
import { PaginatedData } from "@/types/pagination"

type SlotMetadata = {
  count: number
  hasNextPage: boolean
}

type SlotPaginationProps = {
  paginatedSlotMetadata: PaginatedData<SlotMetadata>["metadata"]
}

const SlotPagination = ({ paginatedSlotMetadata }: SlotPaginationProps) => {
  const [pagination, setPagination] = useQueryStates(paginationParser, paginationOptions)

  const [search] = useQueryState("search", searchParser)
  const prevSearch = useRef(search)

  useEffect(() => {
    if (search === prevSearch.current) return
    prevSearch.current = search

    setPagination({ ...pagination, page: 0 })
  }, [pagination, search, setPagination])

  return <Pagination pagination={pagination} onPagination={setPagination} paginatedMetadata={paginatedSlotMetadata} />
}

export { SlotPagination }
