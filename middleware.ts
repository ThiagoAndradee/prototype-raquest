import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  // Check if the user is trying to access the login page
  if (request.nextUrl.pathname === "/login") {
    return NextResponse.next()
  }

  // For all other pages, we'll let the client-side AuthGuard handle the redirect
  // This is because we can't access localStorage in middleware
  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
