// Source - https://stackoverflow.com/a/53513148
// Posted by Shashidhara, modified by community. See post 'Timeline' for change history
// Retrieved 2026-07-15, License - CC BY-SA 4.0

const fromDate = new Date(2026, 6, 13) //Monday 13/07/2026
const toDate = new Date(2026, 7, 13) //13/08/2026

const tempDate = fromDate
const noOfDays = Math.round((toDate.getTime() - fromDate.getTime()) / (1000 * 60 * 60 * 24))
const noOfWeek = noOfDays / 7
const mondays = []
for (let i = 0; i < noOfWeek; i++) {
  tempDate.setDate(tempDate.getDate() + ((7 - tempDate.getDay()) % 7) + 1)
  if (tempDate < toDate) {
    mondays.push(tempDate.getDate() + "/" + (tempDate.getMonth() + 1) + "/" + tempDate.getFullYear())
  }
}

// enum Days {
//   SUNDAY,
//   MONDAY,
//   TUESDAY,
//   WEDNESDAY,
//   THURSDAY,
//   FRIDAY,
//   SATURDAYS,
// }

// function getToday<T>(type: T, day: number): T[keyof T] {
//   const casted = day as keyof T
//   return type[casted]
// }
// const today = new Date().getDay()
