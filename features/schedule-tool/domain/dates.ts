const DAYS_PER_WEEK = 7
const MONDAY = 1

/** Formats a date as "YYYY-MM-DD" in local time, so the day never shifts across time zones. */
export function formatIsoDate(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

/** Parses "YYYY-MM-DD" as a local date (`new Date(iso)` would read it as UTC). */
export function getDateFromIso(isoDate: string): Date {
  const [year, month, day] = isoDate.split("-").map(Number)
  return new Date(year, month - 1, day)
}

/** The next `count` Mondays, starting today when today is a Monday. */
export function getUpcomingMondays(today: Date, count: number): string[] {
  const monday = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  monday.setDate(monday.getDate() + ((MONDAY + DAYS_PER_WEEK - monday.getDay()) % DAYS_PER_WEEK))

  const mondays: string[] = []
  for (let index = 0; index < count; index++) {
    mondays.push(formatIsoDate(monday))
    monday.setDate(monday.getDate() + DAYS_PER_WEEK)
  }
  return mondays
}

/** The Sunday of the last week, when a plan of `weeks` weeks starts on Monday `startDate`. */
export function getEndDate(startDate: string, weeks: number): string {
  const end = getDateFromIso(startDate)
  end.setDate(end.getDate() + weeks * DAYS_PER_WEEK - 1)
  return formatIsoDate(end)
}
