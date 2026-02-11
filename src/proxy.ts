import { NextRequest, NextResponse } from "next/server";
import { getProfileServer } from "./lib/apis/auth";
import { getCartServer } from "./lib/apis/cart";

const SUPPORTED_LOCALES = ["ar", "en"];
const DEFAULT_LOCALE = "ar";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("access_token")?.value;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const hasLocale = SUPPORTED_LOCALES.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );

  if (hasLocale) {
    const locale = pathname.split("/")[1];
    const pathWithoutLocale = pathname.slice(`/${locale}`.length);

    if (pathWithoutLocale.startsWith("/login")) {
      try {
        await getProfileServer();

        const url = request.nextUrl.clone();
        url.pathname = `/${locale}`;

        return NextResponse.redirect(url);
      } catch (error: any) {
        const response = NextResponse.next();

        // response.cookies.delete({
        //   name: "access_token",
        //   path: "/",
        // });

        return response;
      }
    }

    if (pathWithoutLocale.startsWith("/account")) {
      try {
        await getProfileServer();
      } catch (error: any) {
        const url = request.nextUrl.clone();
        url.pathname = `/${locale}/login`;
        url.searchParams.set("redirect", "/account");
        const response = NextResponse.redirect(url);
        // response.cookies.delete({
        //   name: "access_token",
        //   path: "/",
        // });
        return response;
      }
    }

    if (pathWithoutLocale.startsWith("/orders")) {
      try {
        await getProfileServer();
      } catch (error: any) {
        const url = request.nextUrl.clone();
        url.pathname = `/${locale}/login`;
        url.searchParams.set("redirect", "/orders");
        const response = NextResponse.redirect(url);
        // response.cookies.delete({
        //   name: "access_token",
        //   path: "/",
        // });
        return response;
      }
    }

    if (pathWithoutLocale.startsWith("/tent-customization")) {
      try {
        await getProfileServer();
      } catch (error: any) {
        const url = request.nextUrl.clone();
        url.pathname = `/${locale}/login`;
        url.searchParams.set("redirect", "/tent-customization");
        const response = NextResponse.redirect(url);
        // response.cookies.delete({
        //   name: "access_token",
        //   path: "/",
        // });
        return response;
      }
    }

    if (pathWithoutLocale.startsWith("/wishlist")) {
      try {
        await getProfileServer();
      } catch (error: any) {
        const url = request.nextUrl.clone();
        url.pathname = `/${locale}/login`;
        url.searchParams.set("redirect", "/wishlist");
        const response = NextResponse.redirect(url);
        // response.cookies.delete({
        //   name: "access_token",
        //   path: "/",
        // });
        return response;
      }
    }

    if (pathWithoutLocale.startsWith("/checkout")) {
      try {
        await getProfileServer();
        const cart = await getCartServer();
        if(cart.length === 0){
          const url = request.nextUrl.clone();
          url.pathname = `/`;
          const response = NextResponse.redirect(url);
          return response;
        }
      } catch (error: any) {
        const url = request.nextUrl.clone();
        url.pathname = `/${locale}/login`;
        url.searchParams.set("redirect", "/checkout");
        const response = NextResponse.redirect(url);
        // response.cookies.delete({
        //   name: "access_token",
        //   path: "/",
        // });
        return response;
      }
    }

    if (pathWithoutLocale === "/product-details") {
      const url = request.nextUrl.clone();
      url.pathname = `/${locale}/shop`;
      return NextResponse.redirect(url);
    }

    const response = NextResponse.next();
    response.headers.set("x-locale", locale);
    response.headers.set("x-pathname", pathname);

    return response;
  }

  const locale = request.cookies.get("alkhimah_lang")?.value || DEFAULT_LOCALE;

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname}`;

  const response = NextResponse.redirect(url);
  response.headers.set("x-locale", locale);
  response.headers.set("x-pathname", url.pathname);

  return response;
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico).*)"],
};
