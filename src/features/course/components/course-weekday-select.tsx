// import { CourseWeekday } from "@prisma/enums"
import { useTranslations } from "next-intl"
import { useState } from "react"
import { Field } from "@/components/ui/field"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { COURSE_WEEKDAY_LABELS } from "../constants"

type CourseWeekdaySelectProps = {
  id: string
  name: string
  placeholder?: string
  defaultValue?: string
}
const CourseWeekdaySelect = ({ id, name, placeholder, defaultValue }: CourseWeekdaySelectProps) => {
  const t = useTranslations("CourseWeekdaySelect")

  const [courseWeekday, setCourseWeekday] = useState<string>(defaultValue || "")
  const handleSelect = (selectedWeekday: string) => {
    setCourseWeekday(selectedWeekday)
  }

  return (
    <div className="grid grid-cols-2 gap-4">
      <Field>
        <Select defaultValue={defaultValue} onValueChange={handleSelect}>
          <SelectTrigger id={id}>
            <SelectValue placeholder={placeholder} />
            <input type="hidden" name={name} value={courseWeekday} />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {(Object.keys(COURSE_WEEKDAY_LABELS) as Array<string>).map((key) => (
                <SelectItem key={key} value={key}>
                  {t(courseWeekday)}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>
    </div>
    // <Select
    //   id={id}
    //   name={name}
    //   items={weekdays}
    //   placeholder={placeholder}
    //   defaultValue={"MONDAY"}
    //   translationModul="CourseWeekdaySelect"
    //   showClear={false}
    // />
  )
}

export { CourseWeekdaySelect }
