import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { isSupabaseConfigured, supabaseKey, supabaseUrl } from "@/lib/env";

const REF_PATTERN = /^[a-zA-Z0-9-]{3,40}$/;
const PROTECTED = ["/dashboard"];

function supabaseOrigin(): string | null {
  try {
    return supabaseUrl ? new URL(supabaseUrl).origin : null;
  } catch {
    return null;
  }
}

/**
 * Per-request CSP. Scripts need the nonce, so no 'unsafe-inline' or 'unsafe-eval' for scripts in production.
 * Inline style attributes stay allowed (style-src-attr) because React, Motion and the compass set them.
 */
function buildCsp(nonce: string, isHttps: boolean): string {
  const dev = process.env.NODE_ENV !== "production";
  const connect = ["'self'", "https://formspree.io"];
  const origin = supabaseOrigin();
  if (origin) connect.push(origin);
  const directives = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' https://fonts.googleapis.com",
    "style-src-attr 'unsafe-inline'",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: blob:",
    `connect-src ${connect.join(" ")}`,
    "worker-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ];
  if (isHttps) directives.push("upgrade-insecure-requests");
  return directives.join("; ");
}

export async function proxy(request: NextRequest) {
  const nonce = btoa(crypto.randomUUID());
  const csp = buildCsp(nonce, request.nextUrl.protocol === "https:");

  // Build a pass-through response. Reads request.headers each time so refreshed auth cookies are included.
  const passThrough = () => {
    const headers = new Headers(request.headers);
    headers.set("x-nonce", nonce);
    headers.set("content-security-policy", csp);
    const res = NextResponse.next({ request: { headers } });
    res.headers.set("Content-Security-Policy", csp);
    return res;
  };
  const redirectTo = (path: string) => {
    const url = request.nextUrl.clone();
    url.pathname = path;
    url.search = "";
    const res = NextResponse.redirect(url);
    res.headers.set("Content-Security-Policy", csp);
    return res;
  };

  let response = passThrough();
  const isProtected = PROTECTED.some((path) => request.nextUrl.pathname.startsWith(path));

  // Remember a partner referral code for 30 days. The database validates it at sign-up.
  const ref = request.nextUrl.searchParams.get("ref");
  const hasValidRef = ref !== null && REF_PATTERN.test(ref);

  if (isSupabaseConfigured) {
    const supabase = createServerClient(supabaseUrl, supabaseKey, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = passThrough();
          cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
          Object.entries(headers ?? {}).forEach(([key, value]) => response.headers.set(key, value));
        },
      },
    });

    const { data } = await supabase.auth.getClaims();
    if (!data?.claims && isProtected) return redirectTo("/login");
  } else if (isProtected) {
    return redirectTo("/login");
  }

  if (hasValidRef) {
    response.cookies.set("sc_ref", ref.toLowerCase(), {
      maxAge: 60 * 60 * 24 * 30,
      sameSite: "lax",
      path: "/",
    });
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
};
