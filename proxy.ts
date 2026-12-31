import { type NextRequest, NextResponse } from "next/server";

/**
 * Layouts cannot read the query string, so the chosen language is passed on as a request
 * header. It is used once, to set <html lang> correctly in the first response.
 */
export function proxy(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.set("x-site-lang", request.nextUrl.searchParams.get("lang") === "sr" ? "sr" : "en");
  return NextResponse.next({ request: { headers } });
}

export const config = { matcher: ["/", "/concept-a/:path*", "/concept-b/:path*"] };
