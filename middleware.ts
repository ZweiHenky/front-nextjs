import { NextResponse } from "next/server";
 
const locales = ['en-US', 'es']
 
// Get the preferred locale, similar to the above or using a library
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getLocale(request:any) { 
    const {locale} = request.nextUrl.searchParams
    // Si no hay locale en los params, usar 'es' por defecto
    return locale || 'es'
 }
 
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function middleware(request:any) {
  // Check if there is any supported locale in the pathname
  const { pathname } = request.nextUrl
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  )
 
  if (pathnameHasLocale) return
 
  // Redirect if there is no locale
  const locale = getLocale(request)
  request.nextUrl.pathname = `/${locale}${pathname}`
  // e.g. incoming request is /products
  // The new URL is now /en-US/products
  return NextResponse.redirect(request.nextUrl)
}
 
export const config = {
  matcher: [
    // Skip all internal paths (_next, api, static files, public folder)
    '/((?!api|_next/static|_next/image|public|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff|woff2|ttf|otf)).*)',
  ],
}