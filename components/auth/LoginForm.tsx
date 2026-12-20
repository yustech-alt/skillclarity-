"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { PasswordField } from "@/components/auth/PasswordField";
import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/client";
import { validateEmail } from "@/lib/validation";

export function LoginForm({ linkError = false }: { linkError?: boolean }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState<string | undefined>();
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const err = validateEmail(email);
    setEmailError(err);
    if (err) return;
    if (!password) {
      setFormError("Enter your password.");
      return;
    }
    if (!isSupabaseConfigured) {
      setFormError("Sign-in is not configured in this environment.");
      return;
    }
    setSending(true);
    setFormError("");
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim().toLowerCase(), password });
    setSending(false);
    if (error) {
      setFormError(
        error.status === 429
          ? "Too many attempts. Wait a few minutes and try again."
          : "The email or password is not correct, or the email is not confirmed yet.",
      );
      return;
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="auth-card">
      <h1>Sign in</h1>
      <p>Pick up where you left off.</p>
      {linkError ? <p className="msg msg-error" role="alert">That confirmation or reset link is invalid or has expired. Sign in, or request a new link.</p> : null}
      <form className="auth-form" onSubmit={onSubmit} noValidate>
        <div className="field">
          <label htmlFor="li-email">Email</label>
          <input id="li-email" type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={Boolean(emailError)} aria-describedby={emailError ? "li-email-err" : undefined} required />
          {emailError ? <p id="li-email-err" className="field-error">{emailError}</p> : null}
        </div>
        <PasswordField label="Password" value={password} onChange={setPassword} autoComplete="current-password" />
        {formError ? <p className="msg msg-error" role="alert">{formError}</p> : null}
        <button className="btn btn-solid" type="submit" disabled={sending}>
          {sending ? "Signing in\u2026" : "Sign in"}
        </button>
      </form>
      <div className="auth-alt">
        <p><Link href="/reset-password">Forgot your password?</Link></p>
        <p>New here? <Link href="/signup">Create an account</Link></p>
      </div>
    </div>
  );
}
