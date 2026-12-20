"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { PasswordField } from "@/components/auth/PasswordField";
import { createClient } from "@/lib/supabase/client";
import { validatePassword } from "@/lib/validation";

export function UpdatePasswordForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | undefined>();
  const [formError, setFormError] = useState("");
  const [sending, setSending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const err = validatePassword(password);
    setError(err);
    if (err) return;
    setSending(true);
    setFormError("");
    const supabase = createClient();
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setSending(false);
    if (updateError) {
      setFormError("We could not update the password. The reset link may have expired. Request a new one.");
      return;
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="auth-card">
      <h1>Choose a new password</h1>
      <p>Use at least 8 characters.</p>
      <form className="auth-form" onSubmit={onSubmit} noValidate>
        <PasswordField label="New password" value={password} onChange={setPassword} autoComplete="new-password" error={error} />
        {formError ? <p className="msg msg-error" role="alert">{formError}</p> : null}
        <button className="btn btn-solid" type="submit" disabled={sending}>
          {sending ? "Saving\u2026" : "Save password"}
        </button>
      </form>
    </div>
  );
}
