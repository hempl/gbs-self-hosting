"use client"

import { useQueryStates } from "nuqs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { organizationFilterOptions, organizationFilterParser } from "../search-params"

export type OrganizationFilterSelectOption = {
  label: string
  filterKey: string
  filterValue: string
}

type FilterObject = {
  organizationFilterKey: string
  organizationFilterValue: string
}

type FilterSelectProps = {
  value: FilterObject
  onChange: (filter: FilterObject) => void
  options: OrganizationFilterSelectOption[]
}

type SlotOrganizationFilterSelectProps = {
  options: OrganizationFilterSelectOption[]
}

const SlotOrganizationFilterSelect = ({ options }: SlotOrganizationFilterSelectProps) => {
  const [filter, setFilter] = useQueryStates(organizationFilterParser, organizationFilterOptions)

  return <FilterSelect value={filter} onChange={setFilter} options={options} />
}

const FilterSelect = ({ value, onChange, options }: FilterSelectProps) => {
  const handleFilter = (compositeKey: string) => {
    const [organizationFilterKey, organizationFilterValue] = compositeKey.split("_")
    onChange({
      organizationFilterKey,
      organizationFilterValue,
    })
  }
  return (
    <Select
      onValueChange={handleFilter}
      defaultValue={value.organizationFilterKey + "_" + value.organizationFilterValue}
    >
      <SelectTrigger>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.filterKey + option.filterValue} value={option.filterKey + "_" + option.filterValue}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export { SlotOrganizationFilterSelect }
