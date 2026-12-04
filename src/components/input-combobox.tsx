import { useTranslations } from "next-intl"
import { useEffect, useState } from "react"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import { Input } from "@/components/ui/input"

type InputComboboxProps = {
  className?: string
  id: string
  name: string
  items: string[]
  placeholder?: string
  defaultValue?: string
}
const InputCombobox = ({ id, name, items, placeholder, defaultValue }: InputComboboxProps) => {
  const t = useTranslations("InputCombobox")
  const [value, setValue] = useState<string>(defaultValue || "")

  // const hiddenInput = <Input type="hidden" name={name} id={name} required />

  useEffect(() => {
    const hiddenInput = document.getElementById(name) as HTMLInputElement
    if (hiddenInput) {
      hiddenInput.value = value
    }
  }, [name, value])

  return (
    <>
      <Combobox
        id={id}
        name={name}
        items={items}
        onInputValueChange={(curValue: string) => setValue(curValue === value ? "" : curValue)}
        value={value}
        defaultValue={defaultValue}
      >
        <ComboboxInput aria-label={name} className="text-left" placeholder={placeholder} showClear></ComboboxInput>
        <ComboboxContent>
          <ComboboxEmpty>{t("No-items-found")}</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <Input type="hidden" name={name} id={name} required />
    </>
  )
}

export { InputCombobox }
