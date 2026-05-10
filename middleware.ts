import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

const ROOT_DOMAIN = process.env.NEXT_PUBLIC_ROOT_DOMAIN ?? "ourdomain.com";
const ADMIN_HOSTS = new Set([`app.${ROOT_DOMAIN}`, `admin.${ROOT_DOMAIN}`]);
const PROTECTED_PREFIXES = ["/dashboard", "/sites"];

function isProtectedPath(pathname: string): boolean {
  return PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export async function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  const host = request.headers.get("host")?.split(":")[0] ?? "";

  const isAdminHost =
    !host ||
    host === ROOT_DOMAIN ||
    host === `www.${ROOT_DOMAIN}` ||
    ADMIN_HOSTS.has(host) ||
    host === "localhost" ||
    host === "127.0.0.1";

  if (isAdminHost) {
    if (isProtectedPath(url.pathname)) {
      const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
      if (!token) {
        const loginUrl = url.clone();
        loginUrl.pathname = "/login";
        loginUrl.search = "";
        loginUrl.searchParams.set("callbackUrl", `${url.pathname}${url.search}`);
        return NextResponse.redirect(loginUrl);
      }
    }
    return NextResponse.next();
  }

  if (host.endsWith(`.${ROOT_DOMAIN}`)) {
    const slug = host.replace(`.${ROOT_DOMAIN}`, "");

    if (!slug || slug.includes(".")) {
      return NextResponse.next();
    }

    url.pathname = `/s/${slug}${url.pathname === "/" ? "" : url.pathname}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)"],
};
