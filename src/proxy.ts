import { NextRequest, NextResponse } from 'next/server'

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  if (pathname === '/') {
    const localeCookie = request.cookies.get('alkhimah_lang')?.value || 'ar'
    return NextResponse.redirect(new URL(`/${localeCookie}`, request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/', '/:path*'],
}
