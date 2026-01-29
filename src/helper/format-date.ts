import { format } from "date-fns"

const ARABIC_MONTHS = [
  "يناير",
  "فبراير",
  "مارس",
  "أبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر",
]
export function formatDate(
  dateString: string | Date,
  locale: "en" | "ar"
): string {
  const date = new Date(dateString)

  if (locale === "ar") {
    const day = date.getDate()
    const monthIndex = date.getMonth()
    const year = date.getFullYear()

    return `${day} ${ARABIC_MONTHS[monthIndex]} ${year}`
  }

  return format(date, "d MMM yyyy")
}