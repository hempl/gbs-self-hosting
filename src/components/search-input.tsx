"use client"

import { useDebouncedCallback } from "use-debounce"
import { Input } from "./ui/input"

type SearchInputProps = {
  placeholder: string
  onChange: (value: string) => void
  value: string
}

const SearchInput = ({ value, onChange, placeholder }: SearchInputProps) => {
  const handleSearch = useDebouncedCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value)
  }, 250)
  return <Input className="h-10" defaultValue={value} placeholder={placeholder} onChange={handleSearch} />
}

export { SearchInput }
