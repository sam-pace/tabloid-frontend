import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value
  const exp = request.cookies.get('exp')?.value

  if (!token || !exp) {
    console.log(token, exp)
    return NextResponse.redirect(new URL('/login', request.url))
  }

  const now = Math.floor(Date.now() / 1000)
  if (parseInt(exp) < now) {

    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/home/:path*', '/'],

}
