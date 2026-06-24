import { NextRequest, NextResponse } from "next/server";
import createIntlMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const intlMiddleware = createIntlMiddleware(routing);

const PUBLIC_PATHS = ["/login", "/landing", "/"];

// Har bir route uchun ruxsat berilgan rollar
const ROUTE_ROLES: Record<string, string[]> = {
  dashboard:  ["director", "manager", "cashier", "storekeeper"],
  pos:        ["director", "cashier"],
  products:   ["director", "manager", "cashier", "storekeeper"],
  inventory:  ["director", "manager", "storekeeper"],
  customers:  ["director", "manager", "cashier"],
  employees:  ["director"],
  branches:   ["director"],
  suppliers:  ["director", "manager", "storekeeper"],
  purchases:  ["director", "manager", "storekeeper"],
  returns:    ["director", "manager", "cashier"],
  reports:    ["director", "manager"],
  settings:   ["director", "manager", "cashier", "storekeeper"],
};

// Rol uchun standart redirect
const ROLE_REDIRECT: Record<string, string> = {
  director:    "/dashboard",
  manager:     "/dashboard",
  cashier:     "/pos",
  storekeeper: "/inventory",
};

function isPublicPath(pathname: string): boolean {
  const withoutLocale = pathname.replace(/^\/(uz|en|ar)/, "") || "/";
  return PUBLIC_PATHS.some((p) => withoutLocale === p || withoutLocale.startsWith(p));
}

function getRouteKey(pathname: string): string {
  const withoutLocale = pathname.replace(/^\/(uz|en|ar)\//, "");
  return withoutLocale.split("/")[0] || "";
}

interface AuthPayload {
  id: string;
  role: string;
  exp: number;
}

function decodeAuth(cookieValue: string): AuthPayload | null {
  try {
    const decoded = Buffer.from(cookieValue, "base64").toString("utf-8");
    const payload = JSON.parse(decoded) as AuthPayload;
    // Token muddati tekshiruvi
    if (payload.exp && Date.now() > payload.exp) return null;
    if (!payload.id || !payload.role) return null;
    return payload;
  } catch {
    return null;
  }
}

export default async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Statik resurslarni o'tkazib yuborish
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/imgs") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const locale = pathname.split("/")[1] || "en";

  // Public sahifalar — auth tekshiruv shart emas
  if (isPublicPath(pathname)) {
    return intlMiddleware(request);
  }

  // Cookie mavjudligi tekshiruvi
  const authCookie = request.cookies.get("yanchar-auth");
  if (!authCookie?.value) {
    return NextResponse.redirect(new URL(`/${locale}/login`, request.url));
  }

  // Cookie ma'lumotlarini dekodlash
  const payload = decodeAuth(authCookie.value);
  if (!payload) {
    // Yaroqsiz yoki muddati o'tgan cookie — login ga qaytarish
    const response = NextResponse.redirect(new URL(`/${locale}/login`, request.url));
    response.cookies.delete("yanchar-auth");
    return response;
  }

  // Route uchun rol tekshiruvi
  const routeKey = getRouteKey(pathname);
  const allowedRoles = ROUTE_ROLES[routeKey];

  if (allowedRoles && !allowedRoles.includes(payload.role)) {
    // Ruxsat yo'q → rolning standart sahifasiga yo'naltirish
    const defaultPath = ROLE_REDIRECT[payload.role] ?? "/dashboard";
    return NextResponse.redirect(new URL(`/${locale}${defaultPath}`, request.url));
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|imgs|icons|manifest.json).*)"],
};
