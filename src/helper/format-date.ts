import { format, formatDistanceToNowStrict } from "date-fns"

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
  const now = new Date()

  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)
  const diffInMinutes = Math.floor(diffInSeconds / 60)
  const diffInHours = Math.floor(diffInMinutes / 60)
  const diffInDays = Math.floor(diffInHours / 24)
  const diffInWeeks = Math.floor(diffInDays / 7)

  if (diffInWeeks < 4) {
    if (locale === "ar") {
      if (diffInSeconds < 60) {
        return `منذ ${diffInSeconds} ثانية`
      } else if (diffInMinutes < 60) {
        return diffInMinutes === 1
          ? "منذ دقيقة"
          : `منذ ${diffInMinutes} دقيقة`
      } else if (diffInHours < 24) {
        return diffInHours === 1
          ? "منذ ساعة"
          : `منذ ${diffInHours} ساعة`
      } else if (diffInDays < 7) {
        return diffInDays === 1
          ? "منذ يوم"
          : `منذ ${diffInDays} يوم`
      } else {
        return diffInWeeks === 1
          ? "منذ أسبوع"
          : `منذ ${diffInWeeks} أسبوع`
      }
    }

    return formatDistanceToNowStrict(date, { addSuffix: true })
  }

  if (locale === "ar") {
    const day = date.getDate()
    const monthIndex = date.getMonth()
    const year = date.getFullYear()

    return `${day} ${ARABIC_MONTHS[monthIndex]} ${year}`
  }

  return format(date, "d MMM yyyy")
}
