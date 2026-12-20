"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { PasswordField } from "@/components/auth/PasswordField";
import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/client";
import { readReferralCookie, validateEmail, validateName, validatePassword } from "@/lib/validation";

type Errors = { name?: string; email?: string; password?: string; consent?: string };
type Phase = "idle" | "sending" | "check-email" | "error";

export function SignUpForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [phase, setPhase] = useState<Phase>("idle");
  const [formError, setFormError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Errors = {
      name: validateName(name),
      email: validateEmail(email),
      password: validatePassword(password),
      consent: consent ? undefined : "Agree to the privacy policy to create an account.",
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;

    if (!isSupabaseConfigured) {
      setPhase("error");
      setFormError("Account creation is not configured in this environment.");
      return;
    }

    setPhase("sending");
    setFormError("");
    const supabase = createClient();
    const { data, error } = await supabase.auth.signUp({
      email: email.trim().toLowerCase(),
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/confirm`,
        data: {
          display_name: name.trim(),
          privacy_consent: true,
          referral_code: readReferralCookie() ?? null,
        },
      },
    });

    if (error) {
      setPhase("error");
      setFormError(
        error.status === 429
          ? "Too many attempts. Wait a few minutes and try again."
          : "We could not create the account. Check your details and try again.",
      );
      return;
    }

    if (data.session) {
      router.push("/dashboard");
      router.refresh();
      return;
    }
    setPhase("check-email");
  }

  if (phase === "check-email") {
    return (
      <div className="auth-card">
        <h1>Check your email</h1>
        <p className="msg msg-done" role="status">
          If this address can be used for a new account, we sent a confirmation link to {email.trim()}. Open it to finish setting up.
        </p>
        <p className="auth-alt">
          Already confirmed? <Link href="/login">Sign in</Link>
        </p>
      </div>
    );
  }

  return (
    <div className="auth-card">
      <h1>Create your account</h1>
      <p>It takes a minute. We only ask for what we need.</p>
      <form className="auth-form" onSubmit={onSubmit} noValidate>
        <div className="field">
          <label htmlFor="su-name">Preferred name</label>
          <input id="su-name" type="text" autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "su-name-err" : undefined} required />
          {errors.name ? <p id="su-name-err" className="field-error">{errors.name}</p> : null}
        </div>
        <div className="field">
          <label htmlFor="su-email">Email</label>
          <input id="su-email" type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "su-email-err" : undefined} required />
          {errors.email ? <p id="su-email-err" className="field-error">{errors.email}</p> : null}
        </div>
        <PasswordField label="Password" value={password} onChange={setPassword} autoComplete="new-password" error={errors.password} hint="At least 8 characters." />
        <div className="check">
          <input id="su-consent" type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? "su-consent-err" : undefined} />
          <label htmlFor="su-consent">
            I have read the <Link href="/privacy" target="_blank">privacy policy (draft)</Link> and agree to my answers being used to create my career report.
          </label>
        </div>
        {errors.consent ? <p id="su-consent-err" className="field-error" style={{ marginTop: -8, marginBottom: 16 }}>{errors.consent}</p> : null}
        {phase === "error" && formError ? <p className="msg msg-error" role="alert">{formError}</p> : null}
        <button className="btn btn-solid" type="submit" disabled={phase === "sending"}>
          {phase === "sending" ? "Creating account\u2026" : "Create account"}
        </button>
      </form>
      <div className="auth-alt">
        <p>Already have an account? <Link href="/login">Sign in</Link></p>
      </div>
    </div>
  );
}
