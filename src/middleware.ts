import { type NextRequest, NextResponse } from "next/server";
import { isDemoMode } from "@/lib/config";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/portal") || pathname.startsWith("/admin")) {
    if (isDemoMode) {
      const demoUser = request.cookies.get("voci_demo_user");
      if (!demoUser && !pathname.startsWith("/login")) {
        const url = request.nextUrl.clone();
        url.pathname = "/login";
        url.searchParams.set("next", pathname);
        return NextResponse.redirect(url);
      }
      return NextResponse.next();
    }
    // Supabase session refresh would go here with @supabase/ssr middleware
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/portal/:path*", "/admin/:path*"],
};
