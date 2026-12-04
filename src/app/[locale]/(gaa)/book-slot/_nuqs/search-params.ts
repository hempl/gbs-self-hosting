import { createSearchParamsCache, parseAsString } from "nuqs/server"

export const slotIdParser = parseAsString.withDefault("").withOptions({
  shallow: false,
  clearOnDefault: false,
})

export const searchParamsCache = createSearchParamsCache({
  slotId: slotIdParser,
})

export type ParsedSearchParams = Awaited<ReturnType<typeof searchParamsCache.parse>>
