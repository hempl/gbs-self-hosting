// import { format } from "date-fns"
import { de, enUS } from "date-fns/locale"
// import { getLocale } from "next-intl/server"

const getLocaleObjByLocaleStr = (localeStr: string) => {
  switch (localeStr) {
    case "de":
      return de
    case "en":
      return enUS
    default:
      return de
  }
}
// by providing a default string of 'PP' or any of its variants for `formatStr`
// it will format dates in whichever way is appropriate to the locale

// const formatDate = async (date: Date, formatStr = "PP") => {
//   const localeStr = await getLocale()
//   return format(date, formatStr, {
//     locale: getLocaleObjByLocaleStr(localeStr),
//   })
// }

export { getLocaleObjByLocaleStr }
