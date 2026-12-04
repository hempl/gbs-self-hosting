"use client"

import { useQueryState } from "nuqs"
import { SearchInput } from "@/components/search-input"
import { searchParser } from "../search-params"

type SlotSearchInputProps = {
  placeholder: string
}

const SlotSearchInput = ({ placeholder }: SlotSearchInputProps) => {
  const [search, setSearch] = useQueryState("search", searchParser)

  return <SearchInput value={search} onChange={setSearch} placeholder={placeholder} />
}

export { SlotSearchInput }
