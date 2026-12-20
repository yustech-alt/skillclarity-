import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { safeNext } from "@/lib/auth/safeNext";
import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

const OTP_TYPES: readonly EmailOtpType[] = ["email", "signup", "recovery"];

/**
 * Handles email links in two ways:
 * 1. token_hash + type (verifyOtp). Works in any browser or device, so a link opened
 *    from a phone mail app still signs the person in. Needs the matching email templates.
 * 2. code (PKCE exchange). Only works in the browser that started the flow.
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const code = searchParams.get("code");
  const isRecovery = type === "recovery" || searchParams.get("next") === "/update-password";
  const next = safeNext(searchParams.get("next"), isRecovery ? "/update-password" : "/dashboard");
  const failure = new URL(isRecovery ? "/reset-password?error=link" : "/login?error=link", origin);

  if (!isSupabaseConfigured) return NextResponse.redirect(failure);
  const supabase = await createClient();

  if (tokenHash && type && OTP_TYPES.includes(type)) {
    const { error } = await supabase.auth.verifyOtp({ type, token_hash: tokenHash });
    if (!error) return NextResponse.redirect(new URL(next, origin));
    return NextResponse.redirect(failure);
  }

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(next, origin));
  }
  return NextResponse.redirect(failure);
}
