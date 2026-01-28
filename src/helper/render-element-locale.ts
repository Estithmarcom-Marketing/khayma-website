import { Locale } from "@/lib/i18n"

type LocalizedObject = {
  [key: string]: any
}

export function RenderElementLocale(
  field: string,
  locale: Locale,
  data?: LocalizedObject | null
): string {
  if (!data) return ""

  const localizedKey = `${field}_${locale}`
  const fallbackKey = `${field}_ar`

  return (
    data[localizedKey] ??
    data[fallbackKey] ??
    ""
  )
}