import { SelectItem } from "@/components/select-input"
import { InstructorDTO } from "../queries/get-instructors"

export const instructorsToSelectItems = (instructors: InstructorDTO[]): SelectItem[] => {
  return instructors.map((instructor) => {
    return { value: instructor.id, label: instructor.nickName }
  })
}
