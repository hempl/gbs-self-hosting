import { createSearchParamsCache, parseAsBoolean, parseAsInteger, parseAsIsoDate, parseAsString } from "nuqs/server"

// text search
export const searchParser = parseAsString.withDefault("").withOptions({
  shallow: false,
  clearOnDefault: true,
})

// date filter
const fromDate = new Date()
fromDate.setHours(0)
fromDate.setMinutes(0)
fromDate.setSeconds(0)
const toDate = new Date(fromDate).setDate(fromDate.getDate() + 730)

export const dateFilterParser = {
  fromDate: parseAsIsoDate.withDefault(fromDate).withOptions({
    shallow: false,
    clearOnDefault: true,
  }),
  toDate: parseAsIsoDate.withDefault(new Date(toDate)).withOptions({
    shallow: false,
    clearOnDefault: true,
  }),
}

// pagination
export const paginationParser = {
  page: parseAsInteger.withDefault(0),
  size: parseAsInteger.withDefault(25),
}

export const paginationOptions = {
  shallow: false,
  clearOnDefault: false,
}

// sort

export const sortParser = {
  sortKey: parseAsString.withDefault("occurDate"),
  sortValue: parseAsString.withDefault("asc"),
}

export const sortOptions = {
  shallow: false,
  clearOnDefault: false,
}

export const courseFilterParser = {
  courseFilterKey: parseAsString.withDefault("courseId"),
  courseFilterValue: parseAsString.withDefault(""),
}
export const courseFilterOptions = {
  shallow: false,
  clearOnDefault: false,
}

export const eventFilterParser = parseAsBoolean.withDefault(false).withOptions({
  shallow: false,
  clearOnDefault: false,
})

export const organizationFilterParser = {
  organizationFilterKey: parseAsString.withDefault("courseId"),
  organizationFilterValue: parseAsString.withDefault(""),
}

export const organizationFilterOptions = {
  shallow: false,
  clearOnDefault: false,
}

export const searchParamsCache = createSearchParamsCache({
  search: searchParser,
  ...dateFilterParser,
  ...sortParser,
  ...courseFilterParser,
  events: eventFilterParser,
  ...organizationFilterParser,
  ...paginationParser,
})

export type ParsedSearchParams = Awaited<ReturnType<typeof searchParamsCache.parse>>
