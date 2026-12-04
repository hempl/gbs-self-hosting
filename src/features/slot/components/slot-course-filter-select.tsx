"use client"

import { useQueryStates } from "nuqs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { courseFilterOptions, courseFilterParser } from "../search-params"

export type CourseFilterSelectOption = {
  label: string
  filterKey: string
  filterValue: string
}

type FilterObject = {
  courseFilterKey: string
  courseFilterValue: string
}

type FilterSelectProps = {
  value: FilterObject
  onChange: (filter: FilterObject) => void
  options: CourseFilterSelectOption[]
}

type SlotCourseFilterSelectProps = {
  options: CourseFilterSelectOption[]
}

const SlotCourseFilterSelect = ({ options }: SlotCourseFilterSelectProps) => {
  const [filter, setFilter] = useQueryStates(courseFilterParser, courseFilterOptions)

  return <FilterSelect options={options} value={filter} onChange={setFilter} />
}

const FilterSelect = ({ value, onChange, options }: FilterSelectProps) => {
  const handleFilter = (compositeKey: string) => {
    const [courseFilterKey, courseFilterValue] = compositeKey.split("_")
    onChange({
      courseFilterKey,
      courseFilterValue,
    })
  }
  return (
    <Select onValueChange={handleFilter} defaultValue={value.courseFilterKey + "_" + value.courseFilterValue}>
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

export { SlotCourseFilterSelect }
