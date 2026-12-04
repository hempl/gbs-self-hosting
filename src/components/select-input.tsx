import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "./ui/select"

// type SelectInputProps = {
//   id: string
//   name: string
//   placeholder: string
//   onChange: (value: string) => void
//   value: string
// }

// const SelectInput = ({ id, name, value, onChange, placeholder }: SelectInputProps) => {
//   return (
//     <Select name={name} value={weekday.toString()} onValueChange={handleWeekdayChange}>
//       <SelectTrigger
//         id={id}
//         className="w-full border-neutral-300 dark:border-neutral-700 rounded-x4 h-8 bg-white dark:bg-neutral-900"
//       >
//         <div className="flex items-center justify-between w-full">
//           <span className="font-medium text-neutral-900 dark:text-neutral-100">
//             {t(weekdays[weekday].label) || "-------"}
//           </span>
//           {/* {weekdays[weekday].default ? (
//                     <div className="bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 px-2 py-1 mr-2 rounded-md text-xs">
//                       Default
//                     </div>
//                   ) : null} */}
//         </div>
//       </SelectTrigger>
//       <SelectContent>
//         <SelectItem value="0">{t(weekdays[0].label)}</SelectItem>
//         <SelectItem value="1">{t(weekdays[1].label)}</SelectItem>
//         <SelectItem value="2">{t(weekdays[2].label)}</SelectItem>
//         <SelectItem value="3">{t(weekdays[3].label)}</SelectItem>
//         <SelectItem value="4">{t(weekdays[4].label)}</SelectItem>
//         <SelectItem value="5">{t(weekdays[5].label)}</SelectItem>
//         <SelectItem value="6">{t(weekdays[6].label)}</SelectItem>
//       </SelectContent>
//     </Select>
//   )
// }

export type SelectItem = {
  label: string
  value: string
}

type SelectInputProps = {
  id: string
  name: string
  value: string
  onValueChange: (value: string) => void
  items: SelectItem[]
}

const SelectInput = ({ id, name, value, onValueChange, items }: SelectInputProps) => {
  return (
    <Select name={name} onValueChange={onValueChange} defaultValue={value}>
      <SelectTrigger id={id} className="w-full rounded-x4 h-8">
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="">
        <SelectGroup>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value.toString()}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

export { SelectInput }
