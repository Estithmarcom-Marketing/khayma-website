import { NextRequest, NextResponse } from "next/server"

const SUPPORTED_LOCALES = ["ar", "en"]
const DEFAULT_LOCALE = "ar"

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next()
  }

  const hasLocale = SUPPORTED_LOCALES.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  )

  if (hasLocale) {
    // Extract locale from pathname
    const locale = pathname.split("/")[1]
    const pathWithoutLocale = pathname.slice(`/${locale}`.length)
    
    if (pathWithoutLocale === "/product-details") {
      const url = request.nextUrl.clone()
      url.pathname = `/${locale}/shop`
      return NextResponse.redirect(url)
    }
    
    const response = NextResponse.next()
    response.headers.set("x-locale", locale)
    response.headers.set("x-pathname", pathname)
    
    return response
  }

  const locale =
    request.cookies.get("alkhimah_lang")?.value || DEFAULT_LOCALE

  if (pathname === "/product-details") {
    const url = request.nextUrl.clone()
    url.pathname = `/${locale}/shop`
    
    const response = NextResponse.redirect(url)
    response.headers.set("x-locale", locale)
    response.headers.set("x-pathname", url.pathname)
    
    return response
  }

  const url = request.nextUrl.clone()
  url.pathname = `/${locale}${pathname}`

  const response = NextResponse.redirect(url)
  response.headers.set("x-locale", locale)
  response.headers.set("x-pathname", url.pathname)

  return response
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico).*)"],
}