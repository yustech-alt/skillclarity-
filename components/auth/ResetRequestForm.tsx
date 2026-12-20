"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/client";
import { validateEmail } from "@/lib/validation";

export function ResetRequestForm({ linkError = false }: { linkError?: boolean }) {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | undefined>();
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const err = validateEmail(email);
    setEmailError(err);
    if (err) return;
    if (!isSupabaseConfigured) {
      setState("error");
      return;
    }
    setState("sending");
    const supabase = createClient();
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(), {
      redirectTo: `${window.location.origin}/auth/confirm?next=/update-password`,
    });
    setState(error && error.status === 429 ? "error" : "done");
  }

  if (state === "done") {
    return (
      <div className="auth-card">
        <h1>Check your email</h1>
        <p className="msg msg-done" role="status">If an account exists for that address, we sent a link to set a new password.</p>
        <p className="auth-alt"><Link href="/login">Back to sign in</Link></p>
      </div>
    );
  }

  return (
    <div className="auth-card">
      <h1>Reset your password</h1>
      <p>Enter your email and we will send you a link.</p>
      {linkError ? <p className="msg msg-error" role="alert">That reset link is invalid, has expired, or could not be used here. Request a new link below.</p> : null}
      <form className="auth-form" onSubmit={onSubmit} noValidate>
        <div className="field">
          <label htmlFor="rp-email">Email</label>
          <input id="rp-email" type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={Boolean(emailError)} aria-describedby={emailError ? "rp-email-err" : undefined} required />
          {emailError ? <p id="rp-email-err" className="field-error">{emailError}</p> : null}
        </div>
        {state === "error" ? <p className="msg msg-error" role="alert">We could not send the link right now. Wait a few minutes and try again.</p> : null}
        <button className="btn btn-solid" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending\u2026" : "Send reset link"}
        </button>
      </form>
      <p className="auth-alt"><Link href="/login">Back to sign in</Link></p>
    </div>
  );
}
