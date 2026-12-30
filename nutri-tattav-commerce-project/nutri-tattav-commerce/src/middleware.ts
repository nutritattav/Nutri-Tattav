import { NextResponse, type NextRequest } from "next/server";

// Keep middleware lightweight and Edge-safe. Supabase auth is handled by
// the server/browser clients on the routes that need it.
export function middleware(_request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
