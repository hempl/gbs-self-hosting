"use client"

import { useQueryState } from "nuqs"
import { SearchInput } from "@/components/search-input"
import { searchParser } from "../search-params"

type CourseSearchInputProps = {
  placeholder: string
}

const CourseSearchInput = ({ placeholder }: CourseSearchInputProps) => {
  const [search, setSearch] = useQueryState("search", searchParser)

  return <SearchInput value={search} onChange={setSearch} placeholder={placeholder} />
}

export { CourseSearchInput }
