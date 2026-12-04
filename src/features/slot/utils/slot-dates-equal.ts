export const slotDatesEqual = (date1: Date, date2: Date): boolean => {
  const d1 = new Date(
    Date.UTC(date1.getFullYear(), date1.getMonth(), date1.getDate(), date1.getHours(), date1.getMinutes()),
  )
  const d2 = new Date(
    Date.UTC(date2.getFullYear(), date2.getMonth(), date2.getDate(), date2.getHours(), date2.getMinutes()),
  )

  // console.log(
  //   `in slotDatesEqual: d1=${d1}, d2=${d2}, result (d1.getTime() == d2.getTime())=${d1.getTime() === d2.getTime()}`,
  // )

  return d1.getTime() === d2.getTime()
}
